import { COMPANY, fieldStats, naesteEvaluering, STATUS_LABEL, TYPE_KORT, visDato } from '../model.js';
import { demoPlakatHref, demoSagHref, esc, pdfHref } from '../format.js';

export function renderDashboard(state) {
  const stats = fieldStats(state);
  const pct = Math.round((stats.udfyldt / stats.iAlt) * 100);
  const evalPlan = naesteEvaluering(state.kls.evalMaaned);
  const sager = [...state.sager].sort((a, b) => String(b.oprettet).localeCompare(String(a.oprettet))).slice(0, 5);
  const udenAnmeldelse = state.sager.filter((sag) => sag.status !== 'oprettet' && !sag.an?.virkDato);
  const frigivetUdenKs = state.sager.filter((sag) => sag.status === 'frigivet' && !sag.ks?.resultat);

  const opgaver = [];
  if (stats.aabne > 0) {
    opgaver.push({ href: '#/kls', titel: `Udfyld ${stats.aabne} åbne gule felter`, tekst: 'Felterne står i KLS afsnit 3.1 og skal udfyldes, før håndbogen sendes til kontrolinstansen.' });
  } else {
    opgaver.push({ href: '#/kls', titel: 'Alle 28 gule felter er udfyldt', tekst: 'Eksportér JSON, så svarene kan lægges ind i næste udgave af KLS.' });
  }
  if (!evalPlan) {
    opgaver.push({ href: '#/kls', titel: 'Vælg måned for den årlige ledelsesevaluering', tekst: 'Ledelsens evaluering udføres mindst én gang om året.' });
  } else {
    opgaver.push({ href: '#/kontrol', titel: `Ledelsesevaluering: ${evalPlan.maaned} ${evalPlan.aar}`, tekst: 'KLSA indkalder og skriver referat på bilag 06.' });
  }
  opgaver.push({ href: '#/virksomhed', titel: 'FA-godkendelse ansøges', tekst: 'Ole Christian Quitzau er ikke godkendt som fagligt ansvarlig endnu. Godkendelse ansøges hos Sikkerhedsstyrelsen.' });
  if (udenAnmeldelse.length) {
    opgaver.push({ href: '#/sager', titel: `${udenAnmeldelse.length} sag${udenAnmeldelse.length === 1 ? '' : 'er'} uden dato for anmeldelse via Virk`, tekst: 'Anmeldelsen sendes digitalt, før arbejdet begynder, så vidt muligt senest 3 dage før.' });
  }
  if (frigivetUdenKs.length) {
    opgaver.push({ href: `#/sager/${frigivetUdenKs[0].id}/slut`, titel: 'Frigivet sag mangler resultat af slutevaluering', tekst: `${frigivetUdenKs[0].sagsnr || frigivetUdenKs[0].adresse}: bilag 08 skal have et resultat.` });
  }

  return `<section class="hero">
      <p class="kicker">Kvalitetshåndbog | Asbest</p>
      <h1>Kvalitetsledelsessystem for asbestarbejde</h1>
      <p class="lede">${esc(COMPANY.navn)} · CVR ${esc(COMPANY.cvr)}</p>
      <div class="hero-meta">
        <span class="badge badge-draft">Version ${esc(COMPANY.version)} udkast</span>
        <span class="badge badge-navy">${esc(COMPANY.dato)}</span>
        <span class="badge badge-open">Ikke godkendt</span>
      </div>
      <p class="hero-note">${esc(COMPANY.status)}</p>
      <div class="progress" aria-label="Udfyldte gule felter">
        <div class="progress-row"><span>${stats.udfyldt} af ${stats.iAlt} gule felter udfyldt</span><span>${pct}%</span></div>
        <div class="bar"><span style="width:${pct}%"></span></div>
      </div>
      <p class="hero-links"><a href="${esc(pdfHref())}" target="_blank" rel="noopener">Åbn KLS version 0.3 (PDF)</a></p>
    </section>
    <section class="card card-demo">
      <header class="card-h"><h2>Demosag til scanning</h2><span class="badge badge-draft">DEMO</span></header>
      <p>Offentlig side uden kodeord: Ny Skolegade 13, 8723 Løsning. Nøddata, dokumenter og QR-plakat. Kun en demonstration.</p>
      <p class="hero-links"><a href="${esc(demoSagHref())}">Åbn demosag</a> · <a href="${esc(demoPlakatHref())}">A4-plakat</a></p>
    </section>
    <div class="stats">
      <a class="stat" href="#/kls"><span>Åbne felter</span><strong>${stats.aabne}</strong><small>af ${stats.iAlt} i afsnit 3.1</small></a>
      <a class="stat" href="#/kls"><span>Udfyldt</span><strong>${stats.udfyldt}</strong><small>gemt i denne browser</small></a>
      <a class="stat" href="#/sager"><span>Sager</span><strong>${state.sager.length}</strong><small>asbestsager i portalen</small></a>
      <a class="stat" href="#/dokumenter"><span>Dokumenter</span><strong>14</strong><small>KLS og bilag 01 til 11</small></a>
    </div>
    <div class="split">
      <section class="card">
        <header class="card-h"><h2>Kommende opgaver</h2></header>
        <ul class="tasks">
          ${opgaver.map((opgave) => `<li><a href="${esc(opgave.href)}"><strong>${esc(opgave.titel)}</strong><span>${esc(opgave.tekst)}</span></a></li>`).join('')}
        </ul>
      </section>
      <section class="card">
        <header class="card-h"><h2>Genveje</h2></header>
        <div class="shortcuts">
          <a href="#/kls">Udfyld KLS-data</a>
          <a href="#/sager/ny">Opret sag</a>
          <a href="#/dokumenter">Dokumentbibliotek</a>
          <a href="#/kontrol">Visning til kontrolinstans</a>
          <a href="#/virksomhed">Virksomhed og organisation</a>
        </div>
      </section>
    </div>
    <section class="card">
      <header class="card-h"><h2>Seneste sager</h2><a href="#/sager">Alle sager</a></header>
      ${sager.length === 0 ? `<p class="empty">Ingen sager endnu. Opret en sag, når den første opgave skal dokumenteres.</p>` : `<div class="table-wrap"><table class="responsive">
        <thead><tr><th>Sagsnr.</th><th>Adresse</th><th>Type</th><th>Status</th><th>Periode</th></tr></thead>
        <tbody>
          ${sager.map((sag) => `<tr>
            <td data-label="Sagsnr."><a href="#/sager/${esc(sag.id)}/stamdata">${esc(sag.sagsnr || 'Uden nummer')}</a></td>
            <td data-label="Adresse">${esc(sag.adresse)}</td>
            <td data-label="Type">${esc(TYPE_KORT[sag.type] || '')}</td>
            <td data-label="Status">${esc(STATUS_LABEL[sag.status] || '')}</td>
            <td data-label="Periode">${esc(periode(sag))}</td>
          </tr>`).join('')}
        </tbody>
      </table></div>`}
    </section>
    <p class="fine">Data gemmes kun i denne browser, indtil du eksporterer dem. Portalen sender ikke noget til en server.</p>`;
}

function periode(sag) {
  if (sag.fra && sag.til) return `${visDato(sag.fra)} til ${visDato(sag.til)}`;
  if (sag.fra) return `Fra ${visDato(sag.fra)}`;
  return 'Periode ikke sat';
}
