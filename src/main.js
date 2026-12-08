import { GATE_KEY, clearPassword, hasPassword, passwordMatches, savePassword } from './auth.js';
import { applyBind } from './bind.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderDokumenter } from './pages/dokumenter.js';
import { renderKls } from './pages/kls.js';
import { renderKontrol } from './pages/kontrol.js';
import { renderNySag, renderSag, renderSager } from './pages/sager.js';
import { renderVirksomhed } from './pages/virksomhed.js';
import {
  exportPayload, fieldStats, isFilled, normalize, sagsnrForslag, skemaForType, tomAfvigelse, tomSag, tomTilsyn,
  klsCsv, sagerCsv, visTid, TYPER,
} from './model.js';
import { load, resetStore, save, STORAGE_KEY } from './store.js';

const NAV = [
  ['dashboard', '#/', 'Overblik', iconHome],
  ['virksomhed', '#/virksomhed', 'Virksomhed', iconBuilding],
  ['kls', '#/kls', 'Udfyld KLS', iconEdit],
  ['sager', '#/sager', 'Sager', iconFolder],
  ['dokumenter', '#/dokumenter', 'Dokumenter', iconFile],
  ['kontrol', '#/kontrol', 'Kontrolinstans', iconEye],
];

let framed = false;
let toastTimer = 0;
let pendingScroll = '';

function unlocked() {
  return sessionStorage.getItem(GATE_KEY) === 'ok';
}

function boot() {
  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onChange);
  document.addEventListener('submit', onSubmit);
  window.addEventListener('hashchange', () => {
    if (unlocked()) renderView();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY && unlocked()) renderView({ focus: false });
  });
  if (!location.hash) location.hash = '#/';
  if (unlocked()) showApp();
  else showGate();
}

function showGate() {
  framed = false;
  document.body.className = 'is-gate';
  document.getElementById('root').innerHTML = gateHtml();
  document.getElementById('kodeord')?.focus();
}

function showApp() {
  document.body.className = 'is-app';
  if (!framed) {
    document.getElementById('root').innerHTML = frameHtml();
    framed = true;
  }
  renderView();
}

function parseRoute() {
  const hash = location.hash || '#/';
  if (hash === '#/' || hash === '#') return { page: 'dashboard', title: 'Overblik', render: renderDashboard };
  if (hash === '#/virksomhed') return { page: 'virksomhed', title: 'Virksomhed', render: renderVirksomhed };
  if (hash === '#/kls') return { page: 'kls', title: 'Udfyld KLS', render: renderKls };
  if (hash === '#/sager') return { page: 'sager', title: 'Sager', render: renderSager };
  if (hash === '#/sager/ny') return { page: 'sager', title: 'Opret sag', render: renderNySag };
  let match = hash.match(/^#\/sager\/([^/]+)\/([a-z]+)$/);
  if (match) {
    const id = decodeURIComponent(match[1]);
    const tab = match[2];
    return { page: 'sager', title: 'Sag', render: (state) => renderSag(state, id, tab) };
  }
  match = hash.match(/^#\/sager\/([^/]+)$/);
  if (match) {
    const id = decodeURIComponent(match[1]);
    return { page: 'sager', title: 'Sag', render: (state) => renderSag(state, id, 'stamdata') };
  }
  if (hash === '#/dokumenter') return { page: 'dokumenter', title: 'Dokumenter', render: renderDokumenter };
  if (hash === '#/kontrol') return { page: 'kontrol', title: 'Kontrolinstans', render: renderKontrol };
  return {
    page: 'missing',
    title: 'Ikke fundet',
    render: () => '<section class="card"><h1>Siden blev ikke fundet</h1><p><a href="#/">Til overblik</a></p></section>',
  };
}

function renderView({ focus = true } = {}) {
  if (!framed) return;
  const route = parseRoute();
  const state = load();
  document.title = `${route.title} | Zenko asbestportal`;
  document.body.dataset.page = route.page;
  const view = document.getElementById('indhold');
  view.innerHTML = route.render(state);
  markNav(route.page);
  paint(load());
  setNav(false);
  if (pendingScroll) {
    document.getElementById(pendingScroll)?.scrollIntoView({ block: 'start' });
    pendingScroll = '';
  } else if (focus) {
    view.focus();
    window.scrollTo(0, 0);
  }
}

function markNav(page) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const on = link.dataset.nav === page;
    link.classList.toggle('active', on);
    if (on) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function paint(state) {
  document.querySelectorAll('[data-felt]').forEach((el) => {
    const on = isFilled(Number(el.dataset.felt), state);
    el.classList.toggle('ok', on);
    el.classList.toggle('gul', !on);
  });
  document.querySelectorAll('[data-count]').forEach((el) => {
    const nrs = el.dataset.count.split(',').map(Number);
    const done = nrs.filter((nr) => isFilled(nr, state)).length;
    el.textContent = `${done} af ${nrs.length}`;
    el.className = `badge ${done === nrs.length ? 'badge-ok' : 'badge-draft'}`;
  });
  const badge = document.getElementById('nav-aabne');
  if (badge) {
    const { aabne } = fieldStats(state);
    badge.textContent = String(aabne);
    badge.hidden = aabne === 0;
  }
  document.querySelectorAll('[data-show]').forEach((el) => {
    const [key, value] = el.dataset.show.split('=');
    el.hidden = state.kls[key] !== value;
  });
  const saved = document.getElementById('saved-label');
  if (saved) saved.textContent = state.meta?.updatedAt ? `Gemt ${visTid(state.meta.updatedAt)}` : 'Gemmes i denne browser';
}

function commit(el) {
  const state = load();
  const value = el.type === 'checkbox' ? el.checked : el.value;
  if (!applyBind(state, el.dataset.bind, value)) return;
  const result = save(state);
  paint(load());
  if (!result.ok) toast(result.fejl);
}

function onInput(event) {
  const el = event.target;
  if (!(el instanceof HTMLElement)) return;
  if (el.dataset.filter === 'sager') {
    const query = el.value.trim().toLowerCase();
    document.querySelectorAll('tr[data-search]').forEach((row) => {
      row.hidden = Boolean(query) && !row.dataset.search.includes(query);
    });
    return;
  }
  if (el.dataset.filter === 'dokumenter') {
    applyDocFilter(el.value.trim().toLowerCase());
    return;
  }
  if (!el.matches('[data-bind]')) return;
  if (el instanceof HTMLSelectElement || el instanceof HTMLInputElement && ['radio', 'checkbox', 'date'].includes(el.type)) return;
  commit(el);
}

function onChange(event) {
  const el = event.target;
  if (!(el instanceof HTMLElement) || !el.matches('[data-bind]')) return;
  const widget = el instanceof HTMLSelectElement || (el instanceof HTMLInputElement && ['radio', 'checkbox', 'date'].includes(el.type));
  if (widget) commit(el);
}

function onSubmit(event) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.id === 'gate-form') {
    event.preventDefault();
    unlock(form);
  }
  if (form.id === 'ny-sag') {
    event.preventDefault();
    opretSag(form);
  }
}

async function unlock(form) {
  const fejl = document.getElementById('gate-fejl');
  const input = form.querySelector('#kodeord');
  const password = input?.value || '';
  if (form.dataset.mode === 'vaelg') {
    const igen = form.querySelector('#kodeord-igen')?.value || '';
    if (password.length < 4) {
      if (fejl) fejl.textContent = 'Kodeordet skal have mindst 4 tegn.';
      input?.focus();
      return;
    }
    if (password !== igen) {
      if (fejl) fejl.textContent = 'De to kodeord er ikke ens.';
      form.querySelector('#kodeord-igen')?.focus();
      return;
    }
    try {
      await savePassword(password);
    } catch {
      if (fejl) fejl.textContent = 'Kodeordet kunne ikke gemmes i denne browser.';
      return;
    }
    form.reset();
    sessionStorage.setItem(GATE_KEY, 'ok');
    showApp();
    return;
  }
  let ok = false;
  try {
    ok = await passwordMatches(password);
  } catch {
    if (fejl) fejl.textContent = 'Kodeordet kunne ikke tjekkes i denne browser.';
    return;
  }
  if (!ok) {
    if (fejl) fejl.textContent = 'Kodeordet passer ikke.';
    input?.focus();
    return;
  }
  form.reset();
  sessionStorage.setItem(GATE_KEY, 'ok');
  showApp();
}

function opretSag(form) {
  const data = new FormData(form);
  const adresse = String(data.get('adresse') || '').trim();
  const fejl = document.getElementById('ny-fejl');
  if (!adresse) {
    if (fejl) fejl.textContent = 'Skriv adressen.';
    return;
  }
  const type = String(data.get('type') || 'tag');
  const state = load();
  const sag = tomSag();
  sag.sagsnr = String(data.get('sagsnr') || '').trim() || sagsnrForslag(state.sager);
  sag.adresse = adresse;
  sag.postnr = String(data.get('postnr') || '').trim();
  sag.by = String(data.get('by') || '').trim();
  sag.bygherre = String(data.get('bygherre') || '').trim();
  sag.fra = String(data.get('fra') || '');
  sag.til = String(data.get('til') || '');
  sag.type = TYPER.includes(type) ? type : 'tag';
  state.sager.push(sag);
  const result = save(state);
  if (!result.ok) {
    toast(result.fejl);
    return;
  }
  toast('Sagen er oprettet i denne browser.');
  go(`#/sager/${sag.id}/stamdata`);
}

function onClick(event) {
  const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
  if (link && document.body.classList.contains('nav-open')) setNav(false);
  const btn = event.target instanceof Element ? event.target.closest('[data-action]') : null;
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'nav') setNav(!document.body.classList.contains('nav-open'));
  if (action === 'nav-close') setNav(false);
  if (action === 'logout') {
    sessionStorage.removeItem(GATE_KEY);
    showGate();
  }
  if (action === 'reset-kodeord') resetKodeord();
  if (action === 'print') window.print();
  if (action === 'export-json') exportJson();
  if (action === 'export-csv-kls') exportText(`zenko-kls-felter-${stamp()}.csv`, klsCsv(load()), 'text/csv;charset=utf-8');
  if (action === 'export-csv-sager') exportText(`zenko-sager-${stamp()}.csv`, sagerCsv(load()), 'text/csv;charset=utf-8');
  if (action === 'import') document.getElementById('import-file')?.click();
  if (action === 'reset') resetData();
  if (action === 'add-med') addMed();
  if (action === 'del-med') delMed(btn.dataset.id);
  if (action === 'del-sag') delSag(btn.dataset.id);
  if (action === 'add-tilsyn') addTilsyn(btn.dataset.id);
  if (action === 'del-tilsyn') delTilsyn(btn.dataset.sag, btn.dataset.id);
  if (action === 'add-afv') addAfv(btn.dataset.id);
  if (action === 'del-afv') delAfv(btn.dataset.sag, btn.dataset.id);
  if (action === 'filter-doc') {
    document.querySelectorAll('[data-action="filter-doc"]').forEach((chip) => {
      chip.setAttribute('aria-pressed', chip === btn ? 'true' : 'false');
    });
    const search = document.getElementById('dok-soeg');
    applyDocFilter(search instanceof HTMLInputElement ? search.value.trim().toLowerCase() : '', btn.dataset.kat || 'alle');
  }
}

document.addEventListener('change', async (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || input.id !== 'import-file') return;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  let parsed;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    toast('Filen er ikke gyldig JSON.');
    return;
  }
  if (!parsed || typeof parsed !== 'object' || !parsed.kls || !Array.isArray(parsed.sager)) {
    toast('Filen mangler KLS-data eller sager.');
    return;
  }
  const current = load();
  const hasData = Boolean(current.meta?.updatedAt || current.sager.length);
  if (hasData && !window.confirm('Import erstatter KLS-data, sager og dokumentlinks i denne browser.')) return;
  const next = normalize(parsed);
  const result = save(next);
  if (!result.ok) {
    toast(result.fejl);
    return;
  }
  toast('Data er importeret i denne browser.');
  if (unlocked()) renderView({ focus: false });
});

function exportJson() {
  const payload = exportPayload(load());
  exportText(`zenko-kls-data-${stamp()}.json`, JSON.stringify(payload, null, 2), 'application/json');
}

function exportText(filename, content, type) {
  const blob = new Blob([content], { type });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1500);
  toast('Filen er hentet til din computer.');
}

function resetKodeord() {
  const ok = window.confirm('Nulstil kodeordet i denne browser? KLS-data, sager og dokumentlinks bliver liggende. Derefter kan du vælge et nyt kodeord.');
  if (!ok) return;
  try {
    clearPassword();
  } catch {
    const fejl = document.getElementById('gate-fejl');
    if (fejl) fejl.textContent = 'Kodeordet kunne ikke nulstilles i denne browser.';
    return;
  }
  sessionStorage.removeItem(GATE_KEY);
  showGate();
}

function resetData() {
  if (!window.confirm('Nulstil sletter KLS-data, sager og dokumentlinks i denne browser. Kodeordet bliver. Eksportér først, hvis du skal bruge dataene.')) return;
  resetStore();
  toast('Data i denne browser er nulstillet.');
  renderView({ focus: false });
}

function addMed() {
  const state = load();
  state.kls.medarbejdere.push({
    id: crypto.randomUUID(),
    fast: false,
    navn: '',
    stilling: '',
    bevis: '',
    niveauer: { indv: '', indvMindre: '', udv: '', udvMindre: '', kls: '' },
  });
  const result = save(state);
  if (!result.ok) {
    toast(result.fejl);
    return;
  }
  pendingScroll = 'medarbejdere';
  renderView({ focus: false });
}

function delMed(id) {
  const state = load();
  const person = state.kls.medarbejdere.find((item) => item.id === id);
  if (!person || person.fast) return;
  if (!window.confirm('Fjern medarbejderen fra listen i denne browser?')) return;
  state.kls.medarbejdere = state.kls.medarbejdere.filter((item) => item.id !== id);
  save(state);
  pendingScroll = 'medarbejdere';
  renderView({ focus: false });
}

function delSag(id) {
  if (!window.confirm('Slet sagen i denne browser? Det kan ikke fortrydes, medmindre du har en eksport.')) return;
  const state = load();
  state.sager = state.sager.filter((sag) => sag.id !== id);
  const result = save(state);
  if (!result.ok) {
    toast(result.fejl);
    return;
  }
  toast('Sagen er slettet i denne browser.');
  go('#/sager');
}

function addTilsyn(id) {
  const state = load();
  const sag = state.sager.find((item) => item.id === id);
  if (!sag) return;
  const row = tomTilsyn(skemaForType(sag.type));
  sag.tilsyn.push(row);
  const result = save(state);
  if (!result.ok) {
    toast(result.fejl);
    return;
  }
  pendingScroll = `tilsyn-${row.id}`;
  renderView({ focus: false });
}

function delTilsyn(sagId, id) {
  if (!window.confirm('Fjern dette tilsyn i denne browser?')) return;
  const state = load();
  const sag = state.sager.find((item) => item.id === sagId);
  if (!sag) return;
  sag.tilsyn = sag.tilsyn.filter((row) => row.id !== id);
  save(state);
  renderView({ focus: false });
}

function addAfv(id) {
  const state = load();
  const sag = state.sager.find((item) => item.id === id);
  if (!sag) return;
  sag.afvigelser.push(tomAfvigelse());
  const result = save(state);
  if (!result.ok) {
    toast(result.fejl);
    return;
  }
  renderView({ focus: false });
}

function delAfv(sagId, id) {
  if (!window.confirm('Fjern denne afvigelse i denne browser?')) return;
  const state = load();
  const sag = state.sager.find((item) => item.id === sagId);
  if (!sag) return;
  sag.afvigelser = sag.afvigelser.filter((row) => row.id !== id);
  save(state);
  renderView({ focus: false });
}

let docKat = 'alle';

function applyDocFilter(query, kat) {
  if (typeof kat === 'string') docKat = kat;
  document.querySelectorAll('tr[data-kat]').forEach((row) => {
    const katOk = docKat === 'alle' || row.dataset.kat === docKat;
    const textOk = !query || (row.dataset.search || '').includes(query);
    row.hidden = !(katOk && textOk);
  });
}

function go(hash) {
  if (location.hash === hash) renderView();
  else location.hash = hash;
}

function setNav(open) {
  document.body.classList.toggle('nav-open', open);
  document.querySelector('[data-action="nav"]')?.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function toast(text) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('show'), 3400);
}

function stamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function frameHtml() {
  const { aabne } = fieldStats(load());
  return `<a class="skip" href="#indhold">Til indhold</a>
  <div class="app">
    <aside class="sidebar">
      <a class="brand" href="#/">
        <span class="mark" aria-hidden="true">Z</span>
        <span><strong>Zenko</strong><small>Asbestportal</small></span>
      </a>
      <nav aria-label="Hovedmenu">
        ${NAV.map(([id, href, label, draw]) => `<a href="${href}" data-nav="${id}">${draw()}<span>${label}</span>${id === 'kls' ? `<em id="nav-aabne" class="count"${aabne === 0 ? ' hidden' : ''}>${aabne}</em>` : ''}</a>`).join('')}
      </nav>
      <div class="side-foot">
        <p>Version 0.3 udkast<br>8.12.2026</p>
        <p>Udkast, ikke rigtig sikkerhed.</p>
        <button type="button" data-action="logout">Log ud</button>
      </div>
    </aside>
    <button type="button" class="backdrop" data-action="nav-close" aria-label="Luk menu"></button>
    <div class="main">
      <header class="topbar">
        <button type="button" class="icon-btn" data-action="nav" aria-label="Åbn menu" aria-expanded="false">${iconMenu()}</button>
        <p class="top-kicker">Zenko Danmark ApS</p>
        <p id="saved-label" class="saved">Gemmes i denne browser</p>
        <details class="menu">
          <summary>Data</summary>
          <div class="menu-panel">
            <button type="button" data-action="export-json">Eksporter JSON</button>
            <button type="button" data-action="export-csv-kls">Eksporter CSV, KLS-felter</button>
            <button type="button" data-action="export-csv-sager">Eksporter CSV, sager</button>
            <button type="button" data-action="import">Importer JSON</button>
            <button type="button" data-action="reset">Nulstil denne browser</button>
          </div>
        </details>
      </header>
      <div id="indhold" tabindex="-1"></div>
    </div>
  </div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <input id="import-file" type="file" accept="application/json,.json" hidden>`;
}

function gateHtml() {
  const foerste = !hasPassword();
  const form = foerste
    ? `<h2>Vælg kodeord</h2>
      <p>Første besøg i denne browser. Vælg et kodeord, som I husker. Det gemmes kun som hash her.</p>
      <form id="gate-form" data-mode="vaelg">
        <label for="kodeord">Kodeord</label>
        <input id="kodeord" name="kodeord" type="password" autocomplete="new-password" required>
        <label for="kodeord-igen">Gentag kodeord</label>
        <input id="kodeord-igen" name="igen" type="password" autocomplete="new-password" required>
        <button class="btn btn-primary" type="submit">Gem og åbn</button>
        <p id="gate-fejl" class="form-fejl" role="alert"></p>
      </form>`
    : `<h2>Åbn portalen</h2>
      <p>Til intern brug og til kontrolinstansen.</p>
      <form id="gate-form" data-mode="ind">
        <label for="kodeord">Kodeord</label>
        <input id="kodeord" name="kodeord" type="password" autocomplete="current-password" required>
        <button class="btn btn-primary" type="submit">Fortsæt</button>
        <p id="gate-fejl" class="form-fejl" role="alert"></p>
      </form>
      <button type="button" class="btn-text" data-action="reset-kodeord">Glemt kodeord / nulstil</button>
      <p class="fine">Nulstil fjerner kun kodeordet. KLS-data, sager og dokumentlinks bliver liggende.</p>`;
  return `<div class="gate">
    <section class="gate-hero">
      <p class="kicker">Kvalitetshåndbog | Asbest</p>
      <h1>Kvalitetsledelsessystem for asbestarbejde</h1>
      <p>Zenko Danmark ApS<br>CVR 42285757</p>
      <p class="gate-sub">Udkast af 8.12.2026. Ikke godkendt af ledelsen eller kontrolinstansen.</p>
    </section>
    <section class="gate-panel">
      ${form}
      <p class="fine">Udkast, ikke rigtig sikkerhed. GitHub Pages er offentligt, og kodeordet beskytter ikke data mod nogen, der læser sidens kode.</p>
    </section>
  </div>`;
}

function svg(path) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${path}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
function iconHome() { return svg('M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z'); }
function iconBuilding() { return svg('M4 20h16M6 20V6h8v14M14 10h4v10M9 9h2M9 13h2'); }
function iconEdit() { return svg('M4 20h4l10-10-4-4L4 16zM12 6l4 4'); }
function iconFolder() { return svg('M3 7h6l2 2h10v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z'); }
function iconFile() { return svg('M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v6h6'); }
function iconEye() { return svg('M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'); }
function iconMenu() { return svg('M4 7h16M4 12h16M4 17h16'); }

boot();
