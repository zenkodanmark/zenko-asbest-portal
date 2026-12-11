export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function klsPdfHref() {
  return `${import.meta.env.BASE_URL}docs/KLS-Zenko-Danmark-asbest.pdf`;
}

export function klsDocxHref() {
  return `${import.meta.env.BASE_URL}docs/KLS-Zenko-Danmark-asbest.docx`;
}

export function pdfHref() {
  return klsPdfHref();
}

export function demoSagHref() {
  return `${import.meta.env.BASE_URL}sag/demo-ny-skolegade/`;
}

export function demoPlakatHref() {
  return `${import.meta.env.BASE_URL}sag/demo-ny-skolegade/plakat.html`;
}

function idFor(bind) {
  return `f-${String(bind).replace(/[^a-z0-9]+/gi, '-')}`;
}

export function textInput({ label, help, bind, value, placeholder = '', type = 'text' }) {
  const id = idFor(bind);
  return `<div class="field">
    ${label ? `<label for="${id}">${esc(label)}</label>` : ''}
    ${help ? `<p class="help">${esc(help)}</p>` : ''}
    <input id="${id}" type="${esc(type)}" data-bind="${esc(bind)}" value="${esc(value)}" placeholder="${esc(placeholder)}">
  </div>`;
}

export function areaInput({ label, help, bind, value, placeholder = '', rows = 3 }) {
  const id = idFor(bind);
  return `<div class="field">
    ${label ? `<label for="${id}">${esc(label)}</label>` : ''}
    ${help ? `<p class="help">${esc(help)}</p>` : ''}
    <textarea id="${id}" rows="${rows}" data-bind="${esc(bind)}" placeholder="${esc(placeholder)}">${esc(value)}</textarea>
  </div>`;
}

export function selectInput({ label, help, bind, value, options }) {
  const id = idFor(bind);
  return `<div class="field">
    ${label ? `<label for="${id}">${esc(label)}</label>` : ''}
    ${help ? `<p class="help">${esc(help)}</p>` : ''}
    <select id="${id}" data-bind="${esc(bind)}">
      ${options.map((option) => `<option value="${esc(option.value)}" ${option.value === value ? 'selected' : ''}>${esc(option.label)}</option>`).join('')}
    </select>
  </div>`;
}

export function radioGroup({ label, bind, value, options, name }) {
  const group = name || bind;
  return `<fieldset class="field radios">
    ${label ? `<legend>${esc(label)}</legend>` : ''}
    <div class="choices">
      ${options.map((option) => `<label class="choice">
        <input type="radio" name="${esc(group)}" data-bind="${esc(bind)}" value="${esc(option.value)}" ${option.value === value ? 'checked' : ''}>
        <span>${esc(option.label)}</span>
      </label>`).join('')}
    </div>
  </fieldset>`;
}

export function checkInput({ label, bind, checked }) {
  return `<label class="checkline">
    <input type="checkbox" data-bind="${esc(bind)}" ${checked ? 'checked' : ''}>
    <span>${esc(label)}</span>
  </label>`;
}

const CHECK_OPTS = [
  ['ok', 'OK'],
  ['ej', 'Ej OK'],
  ['ir', 'IR'],
  ['', 'Tom'],
];

export function checkList(bindPrefix, items, map) {
  let html = '';
  let last = '';
  for (const item of items) {
    if (item.gruppe !== last) {
      html += `<h3 class="check-h">${esc(item.gruppe)}</h3>`;
      last = item.gruppe;
    }
    const row = map?.[item.key] || {};
    const status = row.status || '';
    const note = row.note || '';
    const name = `${bindPrefix}-${item.key}`;
    html += `<div class="check">
      <p>${esc(item.tekst)}</p>
      <div class="choices compact">
        ${CHECK_OPTS.map(([val, label]) => `<label class="choice">
          <input type="radio" name="${esc(name)}" data-bind="${esc(`${bindPrefix}:${item.key}:status`)}" value="${esc(val)}" ${val !== '' && status === val ? 'checked' : ''}>
          <span>${label}</span>
        </label>`).join('')}
      </div>
      <input type="text" data-bind="${esc(`${bindPrefix}:${item.key}:note`)}" value="${esc(note)}" placeholder="Bemærkning" aria-label="Bemærkning til punktet">
    </div>`;
  }
  return html;
}

export function defRows(rows) {
  return rows.map(([label, value]) => {
    const html = value ? esc(value) : '<span class="muted">Ikke udfyldt</span>';
    return `<tr><th>${esc(label)}</th><td>${html}</td></tr>`;
  }).join('');
}

export function defRowHtml(label, html) {
  return `<tr><th>${esc(label)}</th><td>${html}</td></tr>`;
}

export function linkHtml(url, label) {
  const safe = url;
  if (!safe) return '<span class="muted">Intet link</span>';
  const text = label || safe;
  return `<a href="${esc(safe)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;
}
