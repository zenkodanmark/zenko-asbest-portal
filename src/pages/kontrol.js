import { BILAG_05, BILAG_08 } from '../checklists.js';
import {
  COMPANY, DOKUMENTER, checkCount, fieldStats, safeUrl, STATUS_LABEL, TYPE_KORT, svarTekst, visDato, visTid,
} from '../model.js';
import { esc, linkHtml, pdfHref } from '../format.js';

export function renderKontrol(state) {
  const stats = fieldStats(state);
  const now = visTid(new Date().toISOString());
  return `<article class="kontrol">
    <header class="cover">
      <p class="kicker">Kvalitetshåndbog | Asbest</p>
      <h1>Oversigt til kontrolinstansen</h1>
      <p class="lede">${esc(COMPANY.navn)}</p>
      <p>CVR ${esc(COMPANY.cvr)} · ${esc(COMPANY.adresse)}, ${esc(COMPANY.postnr)} ${esc(COMPANY.by)}</p>
      <p>KLS version ${esc(COMPANY.version)} udkast · ${esc(COMPANY.dato)}</p>
      <p class="hero-note">${esc(COMPANY.status)}</p>
      <p>Til ${esc(COMPANY.kiNavn)}, ${esc(COMPANY.kiAdresse)}</p>
    </header>
    <div class="noprint toolbar">
      <button type="button" class="btn btn-primary" data-action="print">Print eller gem som PDF</button>
      <a class="btn btn-ghost" href="${esc(pdfHref())}" target="_blank" rel="noopener">Åbn KLS-PDF</a>
    </div>
    <p class="note">Skrivebeskyttet udkast. Oplysningerne er det, der ligger i denne browser. De er ikke sendt automatisk. Kontrollen kan få en JSON-eksport og importere den her.</p>
    <section class="card">
      <header class="card-h"><h2>Status</h2></header>
      <div class="stats compact">
        <div class="stat"><span>Gule felter udfyldt</span><strong>${stats.udfyldt}</strong><small>af ${stats.iAlt}</small></div>
        <div class="stat"><span>Åbne felter</span><strong>${stats.aabne}</strong><small>afsnit 3.1</small></div>
        <div class="stat"><span>Sager</span><strong>${state.sager.length}</strong><small>i denne browser</small></div>
        <div class="stat"><span>FA</span><strong>Ansøges</strong><small>ikke godkendt endnu</small></div>
      </div>
      <table class="def">
        <tr><th>Fagligt ansvarlig</th><td>${esc(COMPANY.fa)}. AMU 22907 ${esc(COMPANY.amu22907)}. AMU 22276 ${esc(COMPANY.amu22276)}. ${esc(COMPANY.faStatus)}</td></tr>
        <tr><th>KLS-ansvarlig</th><td>${esc(COMPANY.klsa)}</td></tr>
        <tr><th>Stedfortræder</th><td>${esc(COMPANY.stedfortraeder)}. ${esc(svarTekst(6, state) || 'Bevisdato ikke udfyldt')}</td></tr>
        <tr><th>Kontaktperson</th><td>${esc(svarTekst(19, state) || 'Ikke udfyldt')}</td></tr>
        <tr><th>Aftale</th><td>${esc(svarTekst(20, state) || 'Ikke udfyldt')}</td></tr>
        <tr><th>Udskrevet</th><td>${esc(now)}</td></tr>
      </table>
    </section>
    <section class="card">
      <header class="card-h"><h2>Gule felter</h2></header>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Nr.</th><th>Felt</th><th>Status</th><th>Svar</th></tr></thead>
          <tbody>
            ${stats.felter.map((felt) => `<tr>
              <td>${felt.nr}</td>
              <td>${esc(felt.label)}</td>
              <td>${felt.udfyldt ? '<span class="badge badge-ok">Udfyldt</span>' : '<span class="badge badge-draft">Åben</span>'}</td>
              <td>${esc(svarTekst(felt.nr, state) || 'Ikke udfyldt')}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>
    <section class="card">
      <header class="card-h"><h2>Dokumenter</h2></header>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Nr.</th><th>Titel</th><th>Version</th><th>Status</th><th>Link</th></tr></thead>
          <tbody>
            ${DOKUMENTER.map((dok) => {
              const href = safeUrl(state.dokumentLinks[dok.id] || '');
              const fil = dok.fil ? linkHtml(pdfHref(), 'PDF i portalen') : '';
              const link = href ? linkHtml(href, href) : '<span class="muted">Intet delingslink</span>';
              return `<tr><td>${esc(dok.nr)}</td><td>${esc(dok.titel)}</td><td>${esc(dok.version)}</td><td>${esc(dok.status)}</td><td class="print-url">${fil} ${link}</td></tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </section>
    <section class="card">
      <header class="card-h"><h2>Sager</h2></header>
      ${state.sager.length === 0 ? '<p class="empty">Ingen sager i denne browser.</p>' : state.sager.map((sag) => sagBlok(sag)).join('')}
    </section>
    <p class="fine">Paragraffer i sagsbilagene henviser til BEK 1328. Fra 1.1.2027 gælder BEK 1002, hvor numrene fra § 8 og frem er én lavere. Affaldsreglerne er i KLS v0.3 ikke læst som kilde og skal kontrolleres.</p>
  </article>`;
}

function sagBlok(sag) {
  const b05 = checkCount(BILAG_05, sag.b05);
  const ks = checkCount(BILAG_08, sag.ks?.punkter);
  const tilsyn = sag.tilsyn || [];
  return `<section class="sag-blok">
    <h3>${esc(sag.sagsnr || 'Uden nummer')} · ${esc(sag.adresse || 'Uden adresse')}</h3>
    <p>${esc(TYPE_KORT[sag.type] || '')} · ${esc(STATUS_LABEL[sag.status] || '')} · ${esc(sag.bygherre || 'Bygherre ikke udfyldt')}</p>
    <p>Periode: ${esc(visDato(sag.fra) || 'ikke sat')} til ${esc(visDato(sag.til) || 'ikke sat')}</p>
    <ul class="plain compact">
      <li>Anmeldelse via Virk: ${esc(visDato(sag.an?.virkDato) || 'dato mangler')}. Kvittering: ${esc(sag.an?.kvittering || 'ikke udfyldt')}.</li>
      <li>Affald anmeldt af bygherre: ${esc(sag.aff?.anmeldt || 'ikke udfyldt')}. Bortskaffes af: ${esc(sag.aff?.bortskaffes || 'ikke udfyldt')}.</li>
      <li>Forundersøgelse, bilag 05: ${b05.udfyldt} af ${b05.total} punkter, heraf ${b05.ej} ej OK.</li>
      <li>Tilsyn: ${tilsyn.length}. ${tilsyn.map((row) => `${row.skema} ${visDato(row.dato) || 'uden dato'}`).join(', ')}</li>
      <li>Slutevaluering: ${esc(sag.ks?.resultat === 'godkendt' ? 'Godkendt' : sag.ks?.resultat === 'ikke' ? 'Ikke godkendt' : 'resultat mangler')}. ${ks.udfyldt} af ${ks.total} punkter udfyldt.</li>
      <li>Frigivelse: ${esc(visDato(sag.fri?.dato) || 'dato mangler')}${sag.fri?.tid ? ` kl. ${esc(sag.fri.tid)}` : ''}.</li>
    </ul>
  </section>`;
}
