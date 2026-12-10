'use strict';

const main = document.querySelector('main');
const pages = new Map([['inicio', [...main.children]]]);
const titles = {
  inicio: 'Guía de interfaz',
  catalogo: 'Catálogo de servicios',
  formulario: 'Solicitar una asesoría',
  articulo: 'Artículo institucional',
  componentes: 'Fundamentos y componentes',
  recursos: 'Recursos y contenido'
};
const themeControl = document.querySelector('.theme-control');
const themeTrigger = document.querySelector('#theme-trigger');
const themeMenu = document.querySelector('#theme-menu');
const themeOptions = [...themeMenu.querySelectorAll('[data-theme-choice]')];

function applyTheme(choice) {
  const value = choice.dataset.themeChoice;
  const label = choice.querySelector('span').textContent;
  if (value === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = value;
  themeTrigger.querySelector('span').textContent = label;
  themeTrigger.querySelector('use').setAttribute('href', choice.querySelector('use').getAttribute('href'));
  themeTrigger.setAttribute('aria-label', 'Tema: ' + label);
  themeOptions.forEach(option => option.setAttribute('aria-checked', String(option === choice)));
}

function openTheme(option = themeOptions.find(item => item.getAttribute('aria-checked') === 'true')) {
  themeMenu.hidden = false;
  themeTrigger.setAttribute('aria-expanded', 'true');
  option.focus();
}

function closeTheme(restoreFocus = false) {
  if (themeMenu.hidden) return;
  themeTrigger.setAttribute('aria-expanded', 'false');
  themeMenu.hidden = true;
  if (restoreFocus) themeTrigger.focus({ preventScroll: true });
}

applyTheme(themeOptions.find(item => item.dataset.themeChoice === document.documentElement.dataset.theme) || themeOptions[0]);
themeTrigger.addEventListener('click', () => {
  if (themeMenu.hidden) openTheme();
  else closeTheme(true);
});
themeTrigger.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    openTheme(event.key === 'ArrowDown' ? themeOptions[0] : themeOptions.at(-1));
  }
});
themeMenu.addEventListener('keydown', event => {
  const current = themeOptions.indexOf(document.activeElement);
  const count = themeOptions.length;
  const targets = { ArrowDown: (current + 1) % count, ArrowUp: (current - 1 + count) % count, Home: 0, End: count - 1 };
  if (Object.hasOwn(targets, event.key)) {
    event.preventDefault();
    themeOptions[targets[event.key]].focus();
  } else if (event.key === 'Escape') {
    event.preventDefault();
    closeTheme(true);
  }
});
themeOptions.forEach(option => option.addEventListener('click', () => {
  applyTheme(option);
  closeTheme(true);
  try { localStorage.setItem('icesi-design-theme', option.dataset.themeChoice); } catch {}
}));
themeControl.addEventListener('focusout', event => {
  if (!themeControl.contains(event.relatedTarget)) closeTheme();
});
document.addEventListener('pointerdown', event => {
  if (!themeControl.contains(event.target)) closeTheme();
});

function normalize(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es').trim();
}

const services = [
  ['Formación y asesoría', 'Biblioteca', 'Acompañamiento para buscar, seleccionar y citar fuentes.', '#formulario'],
  ['Guías de investigación', 'Biblioteca', 'Empieza a organizar las fuentes de tu trabajo académico.', '#articulo'],
  ['Recursos digitales', 'Biblioteca', 'Conoce las herramientas de consulta y aprendizaje.', 'https://www.icesi.edu.co/biblioteca/recursos-de-informacion/'],
  ['Oferta académica', 'Académico', 'Consulta los programas de la Universidad Icesi.', 'https://www.icesi.edu.co/programas/'],
  ['Solicitud de orientación', 'Trámites', 'Prueba una solicitud guiada en tres pasos.', '#formulario']
];

function setupCatalog() {
  const search = document.querySelector('#service-search');
  const category = document.querySelector('#service-category');
  const list = document.querySelector('#services');
  const count = document.querySelector('#service-count');
  function update() {
    const query = normalize(search.value);
    const records = services.filter(([title, group, description]) =>
      (!category.value || group === category.value) && normalize([title, group, description].join(' ')).includes(query));
    count.textContent = records.length === 1 ? '1 servicio encontrado' :
      records.length ? records.length + ' servicios encontrados' : 'Sin resultados. Cambia la búsqueda o la categoría.';
    list.replaceChildren(...records.map(([title, group, description, href]) => {
      const link = document.createElement('a');
      link.href = href;
      link.className = 'card';
      const groupName = document.createElement('span');
      groupName.className = 'overline';
      groupName.textContent = group;
      const heading = document.createElement('h2');
      heading.textContent = title;
      const paragraph = document.createElement('p');
      paragraph.textContent = description;
      const action = document.createElement('span');
      action.className = 'card-action';
      action.textContent = 'Ver servicio';
      link.append(groupName, heading, paragraph, action);
      return link;
    }));
  }
  search.addEventListener('input', update);
  category.addEventListener('change', update);
  update();
}

const advisories = ['Búsqueda de información', 'Citación y referencias', 'Herramientas digitales', 'Revisión de estrategia'];

function setupCombo(form) {
  const input = form.elements.advisory;
  const combo = input.closest('.combo');
  const toggle = combo.querySelector('button');
  const list = combo.querySelector('[role="listbox"]');
  const status = combo.querySelector('[role="status"]');
  let matches = [];
  let current = -1;

  function close() {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    toggle.setAttribute('aria-label', 'Mostrar opciones');
    status.textContent = '';
    current = -1;
  }

  function show(query = '') {
    matches = advisories.filter(label => normalize(label).includes(normalize(query)));
    current = -1;
    list.replaceChildren(...matches.map((label, i) => {
      const li = document.createElement('li');
      li.id = 'advisory-option-' + i;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      li.textContent = label;
      li.addEventListener('click', () => choose(i));
      return li;
    }));
    if (!matches.length) {
      const unavailable = document.createElement('li');
      unavailable.setAttribute('role', 'option');
      unavailable.setAttribute('aria-disabled', 'true');
      unavailable.textContent = 'Sin coincidencias';
      list.append(unavailable);
    }
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    input.removeAttribute('aria-activedescendant');
    toggle.setAttribute('aria-label', 'Ocultar opciones');
    status.textContent = matches.length === 1 ? '1 opción disponible' :
      matches.length ? matches.length + ' opciones disponibles' : 'Sin coincidencias';
  }

  function choose(index) {
    input.value = matches[index];
    input.dispatchEvent(new Event('change', { bubbles: true }));
    close();
    input.focus();
  }

  toggle.addEventListener('click', () => {
    input.focus();
    if (list.hidden) show();
    else close();
  });
  input.addEventListener('input', () => show(input.value));
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !list.hidden) {
      event.preventDefault();
      close();
    } else if (event.key === 'Enter' && !list.hidden) {
      event.preventDefault();
      if (current >= 0) choose(current);
    } else if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      if (list.hidden) show();
      if (!matches.length) return;
      const change = event.key === 'ArrowDown' ? 1 : -1;
      current = (current < 0 && change < 0) ? matches.length - 1 : (current + change + matches.length) % matches.length;
      [...list.children].forEach((option, i) => option.setAttribute('aria-selected', String(i === current)));
      const option = list.children[current];
      input.setAttribute('aria-activedescendant', option.id);
      option.scrollIntoView({ block: 'nearest' });
    }
  });
  combo.addEventListener('focusout', event => {
    if (!combo.contains(event.relatedTarget)) close();
  });
  list.addEventListener('pointerdown', event => event.preventDefault());
  return close;
}

function setupForm() {
  const form = document.querySelector('#request');
  const steps = [...form.querySelectorAll('[data-step]')];
  const marks = [...main.querySelectorAll('.steps li')];
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#continue');
  const done = document.querySelector('#request-done');
  const review = document.querySelector('#request-review');
  const status = document.querySelector('#request-status');
  const closeCombo = setupCombo(form);
  let step = 0;
  let pending = false;

  function showStep(index) {
    closeCombo();
    step = index;
    steps.forEach((panel, i) => { panel.hidden = i !== index; });
    marks.forEach((mark, i) => {
      mark.classList.toggle('is-complete', i < index);
      if (i === index) mark.setAttribute('aria-current', 'step');
      else mark.removeAttribute('aria-current');
    });
    previous.disabled = index === 0;
    next.firstChild.textContent = index === 2 ? 'Simular envío ' : 'Siguiente ';
    steps[index].querySelector('h2').focus();
  }

  function fieldError(field) {
    const value = field.value.trim();
    if (!value) return 'Completa este campo.';
    if (field.validity.typeMismatch) return 'Escribe un correo con el formato nombre@dominio.com.';
    if (field.name === 'confirmEmail' && value.toLowerCase() !== form.elements.email.value.trim().toLowerCase()) {
      return 'Los correos deben coincidir.';
    }
    if (field.name === 'advisory' && !advisories.includes(value)) return 'Elige una de las opciones de la lista.';
    return '';
  }

  function validate(field) {
    const text = fieldError(field);
    if (text) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    const message = document.getElementById(field.getAttribute('aria-describedby'));
    if (text) message.classList.add('has-feedback');
    message.classList.toggle('error', Boolean(text));
    message.textContent = text;
    return !text;
  }

  function revalidate(event) {
    if (event.target.matches('[aria-invalid]')) validate(event.target);
    const confirmation = form.elements.confirmEmail;
    if (event.target === form.elements.email && confirmation.hasAttribute('aria-invalid')) validate(confirmation);
  }

  form.addEventListener('input', revalidate);
  form.addEventListener('change', revalidate);

  function showReview() {
    const labels = [['Nombre', 'applicant'], ['Correo', 'email'], ['Asesoría', 'advisory'], ['Consulta', 'details']];
    review.replaceChildren(...labels.map(([text, name]) => {
      const row = document.createElement('div');
      const title = document.createElement('dt');
      const value = document.createElement('dd');
      title.textContent = text;
      value.textContent = form.elements[name].value.trim();
      row.append(title, value);
      return row;
    }));
  }

  previous.addEventListener('click', () => showStep(step - 1));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (pending) return;
    const active = steps[step];
    const invalid = [...active.querySelectorAll('[required]')].filter(field => !validate(field));
    const alert = active.querySelector('.form-alert');
    if (alert) alert.textContent = invalid.length ? 'Revisa los campos marcados para continuar.' : '';
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    if (step !== 2) {
      if (step === 1) showReview();
      showStep(step + 1);
      return;
    }
    pending = true;
    next.disabled = true;
    previous.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Preparando la confirmación…';
    setTimeout(() => {
      pending = false;
      next.disabled = false;
      form.removeAttribute('aria-busy');
      status.textContent = '';
      form.hidden = true;
      marks.at(-1).removeAttribute('aria-current');
      marks.at(-1).classList.add('is-complete');
      done.hidden = false;
      if (done.isConnected) done.querySelector('h2').focus();
    }, 450);
  });

  document.querySelector('#restart').addEventListener('click', () => {
    form.reset();
    for (const message of form.querySelectorAll('.has-feedback')) message.classList.remove('has-feedback');
    done.hidden = true;
    form.hidden = false;
    showStep(0);
  });
}

function setupResources() {
  const dialog = main.querySelector('#resource-dialog');
  main.querySelector('#resource-dialog-trigger').addEventListener('click', () => dialog.showModal());
  for (const preview of main.querySelectorAll('.document-preview')) {
    preview.addEventListener('toggle', () => {
      if (!preview.open || preview.querySelector('iframe')) return;
      const frame = document.createElement('iframe');
      frame.title = preview.dataset.title;
      frame.referrerPolicy = 'no-referrer';
      frame.src = preview.dataset.src;
      preview.append(frame);
    });
  }
}

let activeRoute = 'inicio';
function navigate(initial = false) {
  if (location.hash === '#contenido') return;
  closeTheme();
  const [requested, section] = location.hash === '#plantillas' ? ['inicio', 'examples-heading'] : location.hash.slice(1).split('/');
  const route = Object.hasOwn(titles, requested) ? requested : 'inicio';

  if (route !== activeRoute) {
    for (const media of main.querySelectorAll('video, audio')) media.pause();
    const dialog = main.querySelector('dialog[open]');
    if (dialog) dialog.close();
    if (!pages.has(route)) {
      const template = document.getElementById(route);
      const nodes = [...template.content.cloneNode(true).children];
      pages.set(route, nodes);
      main.replaceChildren(...nodes);
      if (route === 'catalogo') setupCatalog();
      if (route === 'formulario') setupForm();
      if (route === 'recursos') setupResources();
    } else {
      main.replaceChildren(...pages.get(route));
    }
    activeRoute = route;
  }

  const target = section ? document.getElementById(section) : null;
  const heading = main.querySelector('h1');
  document.title = 'Icesi Design · ' + titles[route];
  document.querySelectorAll('.top-nav a[href^="#"]').forEach(link => {
    const tab = route === 'recursos' || route === 'componentes' ? '#componentes' : '#inicio';
    if (link.hash === tab) link.setAttribute('aria-current', link.hash === '#' + route ? 'page' : 'location');
    else link.removeAttribute('aria-current');
  });
  if (target && main.contains(target)) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  } else if (!initial) {
    window.scrollTo(0, 0);
    (heading.hasAttribute('tabindex') ? heading : main).focus({ preventScroll: true });
  }
}

window.addEventListener('hashchange', () => navigate());
navigate(true);
