import { DOKUMENTER, safeUrl } from '../model.js';
import { esc, klsDocxHref, klsPdfHref, linkHtml } from '../format.js';

export function renderDokumenter(state) {
  const kats = ['Alle', 'Kvalitetshåndbog', 'Styring', 'Sagsbilag'];
  return `<header class="page-h">
      <p class="eyebrow">Bibliotek</p>
      <h1>Dokumenter</h1>
      <p>KLS og bilag 01 til 11, herunder 08A og 08B. Håndbogen kan ses og hentes her. Øvrige filer kan ligge som delingslink fra OneDrive.</p>
    </header>
    <div class="toolbar noprint">
      <div class="filters" role="group" aria-label="Kategori">
        ${kats.map((kat, i) => `<button type="button" class="chip" data-action="filter-doc" data-kat="${esc(kat === 'Alle' ? 'alle' : kat)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(kat)}</button>`).join('')}
      </div>
      <input id="dok-soeg" data-filter="dokumenter" type="search" placeholder="Søg i titel eller bilagsnr." aria-label="Søg i dokumenter">
    </div>
    <section class="card">
      <div class="table-wrap">
        <table class="docs responsive">
          <thead>
            <tr><th>Nr.</th><th>Dokument</th><th>Kategori</th><th>Version</th><th>Dato</th><th>Status</th><th>Opbevaring</th><th>Link</th></tr>
          </thead>
          <tbody>
            ${DOKUMENTER.map((dok) => dokumentRaekke(dok, state)).join('')}
          </tbody>
        </table>
      </div>
    </section>
    <p class="fine">Links gemmes i denne browser sammen med resten af dataene. Et link åbner kun, hvis det begynder med http eller https.</p>`;
}

function dokumentRaekke(dok, state) {
  const raw = state.dokumentLinks[dok.id] || '';
  const href = safeUrl(raw);
  const soeg = `${dok.nr} ${dok.titel} ${dok.kategori}`.toLowerCase();
  const fil = dok.fil
    ? `<a href="${esc(klsPdfHref())}" target="_blank" rel="noopener">Se KLS</a> <a href="${esc(klsDocxHref())}" download>Hent KLS</a>`
    : '';
  const link = href
    ? linkHtml(href, 'Åbn delingslink')
    : (dok.fil ? '' : '<span class="muted">Intet link</span>');
  return `<tr data-kat="${esc(dok.kategori)}" data-search="${esc(soeg)}">
    <td data-label="Nr.">${esc(dok.nr)}</td>
    <td data-label="Dokument"><strong>${esc(dok.titel)}</strong><br><span class="muted">${esc(dok.grundlag)}</span></td>
    <td data-label="Kategori">${esc(dok.kategori)}</td>
    <td data-label="Version">${esc(dok.version)}</td>
    <td data-label="Dato">${esc(dok.dato)}</td>
    <td data-label="Status"><span class="badge ${dok.status === 'Gældende' ? 'badge-ok' : 'badge-draft'}">${esc(dok.status)}</span></td>
    <td data-label="Opbevaring">${esc(dok.opbevaring)}</td>
    <td data-label="Link">
      <div class="link-cell">
        ${fil}
        ${link}
        <input type="url" data-bind="doc:${esc(dok.id)}" value="${esc(raw)}" placeholder="Delingslink fra OneDrive" aria-label="Delingslink til ${esc(dok.nr)}">
      </div>
    </td>
  </tr>`;
}
