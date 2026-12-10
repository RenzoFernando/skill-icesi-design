const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const { AxeBuilder } = require('@axe-core/playwright');

const local = pathToFileURL(path.resolve(__dirname, '../index.html')).href;
const url = process.env.ICESI_DEMO_URL || local;

async function audit(page, label) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  assert.deepEqual(violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]), [], label);
}

async function examples(page) {
  await page.goto(url);
  await page.locator('h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  assert.ok(await page.locator('img').evaluateAll(images => images.every(img => img.complete && img.naturalWidth)));
  await audit(page, 'Portada');

  await page.getByRole('link', { name: /Catálogo de servicios/ }).click();
  await page.getByRole('heading', { name: 'Catálogo de servicios', exact: true }).waitFor();
  const search = page.getByRole('searchbox', { name: 'Buscar servicio' });
  await search.fill('investigacion');
  assert.equal(await page.locator('#services .card').count(), 1);
  await search.fill('xx');
  await page.getByText(/Sin resultados/).waitFor();
  await search.fill('');
  await page.getByLabel('Categoría').selectOption('Biblioteca');
  assert.equal(await page.locator('#services .card').count(), 3);
  await audit(page, 'Catálogo filtrado');

  await page.getByRole('link', { name: /Guías de investigación/ }).click();
  await page.getByRole('heading', { name: 'Encuentra apoyo para tu investigación' }).waitFor();
  await page.getByRole('link', { name: 'Pedir una asesoría' }).click();
  await page.waitForFunction(() => document.activeElement.id === 'asesoria');
  await page.getByRole('link', { name: 'Probar la solicitud' }).click();
  const next = page.getByRole('button', { name: 'Siguiente' });
  const name = page.getByRole('textbox', { name: 'Nombre completo' });
  await name.focus();
  assert.equal(await page.locator('.float-box label').evaluate(label => getComputedStyle(label).transitionDuration), '0s');
  await next.click();
  assert.equal(await name.getAttribute('aria-invalid'), 'true');
  await page.waitForFunction(() => document.activeElement.id === 'applicant');
  await name.fill('Ejemplo Icesi');
  const email = page.getByRole('textbox', { name: 'Correo', exact: true });
  const confirm = page.getByRole('textbox', { name: 'Verifica tu correo' });
  await email.fill('ejemplo@example.com');
  await confirm.fill('distinto@example.com');
  await next.click();
  await page.getByText('Los correos deben coincidir.').waitFor();
  await audit(page, 'Formulario con error');

  await confirm.fill('ejemplo@example.com');
  await next.click();
  await page.waitForFunction(() => document.activeElement.textContent === 'Datos de la solicitud');
  const combo = page.getByRole('combobox', { name: 'Tipo de asesoría' });
  await combo.fill('citacion');
  await page.getByRole('option', { name: 'Citación y referencias' }).waitFor();
  await audit(page, 'Formulario con lista abierta');
  await combo.press('ArrowDown');
  assert.ok(await combo.getAttribute('aria-activedescendant'));
  await combo.press('Enter');
  assert.equal(await combo.inputValue(), 'Citación y referencias');
  await page.getByRole('textbox', { name: 'Cuéntanos qué necesitas' }).fill('Ejemplo para organizar referencias.');
  await page.getByRole('button', { name: 'Anterior' }).click();
  assert.equal(await name.inputValue(), 'Ejemplo Icesi');
  await next.click();
  await next.click();
  await page.getByText('Ejemplo para organizar referencias.').waitFor();
  await page.getByRole('button', { name: 'Simular envío' }).click();
  await page.getByRole('heading', { name: 'Demostración completada' }).waitFor();
  await page.getByRole('button', { name: 'Probar otra solicitud' }).click();
  assert.equal(await name.inputValue(), '');

  await page.getByRole('link', { name: 'Componentes', exact: true }).click();
  await page.getByRole('heading', { name: 'Fundamentos y componentes' }).waitFor();
  const theme = page.locator('#theme-trigger');
  const themeMenu = page.getByRole('menu', { name: 'Tema de apariencia' });
  await theme.focus();
  await page.keyboard.press('ArrowDown');
  await themeMenu.waitFor();
  assert.equal(await theme.getAttribute('aria-expanded'), 'true');
  assert.equal(await themeMenu.getByRole('menuitemradio').count(), 3);
  await page.keyboard.press('End');
  await page.waitForFunction(() => document.activeElement.dataset.themeChoice === 'dark');
  await page.keyboard.press('Enter');
  await themeMenu.waitFor({ state: 'hidden' });
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  assert.equal(await theme.locator('use').first().getAttribute('href'), '#moon');
  await page.waitForFunction(() => document.activeElement.id === 'theme-trigger');
  await audit(page, 'Componentes en oscuro');
  await page.reload();
  assert.equal(await theme.getAttribute('aria-label'), 'Tema: Oscuro');
  await theme.click();
  await page.keyboard.press('Escape');
  await themeMenu.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement.id === 'theme-trigger');
  await page.emulateMedia({colorScheme:'dark'});
  await theme.click();
  await themeMenu.getByRole('menuitemradio', {name:'Sistema'}).click();
  assert.equal(await page.locator('html').getAttribute('data-theme'), null);
  assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(18, 18, 18)');

  await page.getByRole('link', { name: 'Ver muestras de recursos', exact: true }).click();
  await page.getByRole('heading', { name: 'Recursos y contenido', exact: true }).waitFor();
  await audit(page, 'Recursos en oscuro');
  await page.getByRole('link', { name: 'Documentos', exact: true }).click();
  await page.waitForFunction(() => document.activeElement.id === 'documentos');
  assert.equal(await page.locator('.document-preview iframe').count(),0);
  await page.getByText('Mostrar vista previa del PDF',{exact:true}).click();
  const pdf = page.locator('iframe[title="Vista previa de la ficha de publicación en PDF"]');
  await pdf.waitFor();
  assert.equal(await pdf.getAttribute('src'),'site/assets/recursos/ficha-publicacion.pdf');
  await page.getByText('Mostrar vista previa del PDF',{exact:true}).click();
  await page.getByText('Mostrar versión web de ejemplo',{exact:true}).click();
  await page.frameLocator('[title="Versión web de una carta institucional de ejemplo"]')
    .getByRole('heading',{name:'Carta institucional de ejemplo'}).waitFor();
  await page.getByText('Mostrar versión web de ejemplo',{exact:true}).click();
  await page.getByText('Consultar relaciones en tabla',{exact:true}).click();
  await page.getByRole('table',{name:'Relaciones del proceso'}).waitFor();
  const openDialog = page.getByRole('button',{name:'Abrir detalles del recurso'});
  await openDialog.click();
  const dialog = page.getByRole('dialog',{name:'Antes de publicar un recurso'});
  await dialog.waitFor();
  await audit(page, 'Diálogo de recurso');
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  await page.waitForFunction(() => document.activeElement.id === 'resource-dialog-trigger');
  const state = await page.locator('video').evaluate(async el=>{
    await el.play();
    el.pause();
    return [el.duration, el.textTracks.length];
  });
  assert.deepEqual(state,[7,1]);
  const duration = await page.locator('audio').evaluate(async el=>{
    await el.play();
    el.pause();
    return el.duration;
  });
  assert.ok(duration>=3 && duration<3.2);
  await page.getByRole('link',{name:'Plantillas',exact:true}).click();
  await page.getByRole('link',{name:'Explorar plantillas',exact:true}).click();
  await page.waitForFunction(()=>document.activeElement.id==='examples-heading');
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.ICESI_CHROME,
    ignoreDefaultArgs: ['--hide-scrollbars']
  });
  const context = await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await examples(page);

  for (const width of [320, 360, 768, 1280, 1920]) {
    const context = await browser.newContext({viewport:{width,height:900},hasTouch:width===360});
    const sample = await context.newPage();
    sample.on('pageerror', error => errors.push(error.message));
    for (const route of ['inicio','catalogo','formulario','articulo','componentes','recursos']) {
      await sample.goto(url + '#' + route);
      await sample.locator('h1').waitFor();
      assert.equal(await sample.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, route + ' a ' + width);
    }
    if (width === 360) {
      await sample.getByRole('button',{name:'Tema: Sistema'}).tap();
      const menu = sample.getByRole('menu',{name:'Tema de apariencia'});
      await menu.getByRole('menuitemradio',{name:'Claro'}).tap();
      assert.equal(await sample.locator('html').getAttribute('data-theme'),'light');
      await sample.getByRole('navigation',{name:'Navegación principal'}).getByRole('link',{name:'Componentes',exact:true}).tap();
      await sample.getByRole('link', {name:'Probar formulario',exact:true}).tap();
      await sample.getByRole('heading', {name:'Solicitar una asesoría'}).waitFor();
    }
    await context.close();
  }
  assert.deepEqual(errors, []);
  await browser.close();
  console.log('Muestrario verificado en cinco anchos: tema, medios, documentos, diálogo, rutas, formulario y axe.');
})().catch(error => { console.error(error); process.exit(1); });
