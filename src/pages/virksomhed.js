import { COMPANY, svarTekst, visDato } from '../model.js';
import { defRowHtml, defRows, esc, linkHtml } from '../format.js';

export function renderVirksomhed(state) {
  const k = state.kls;
  const admin = k.admin === 'ja' ? k.adminNavn : k.admin === 'ingen' ? 'Ingen i organisationsplanen' : '';
  const leder = k.arbejdsleder === 'ja'
    ? `${k.arbejdslederNavn}${k.arbejdslederOpgaver ? `. ${k.arbejdslederOpgaver}` : ''}`
    : k.arbejdsleder === 'ingen' ? 'Ingen' : '';
  const federicoDato = k.federicoDato ? visDato(k.federicoDato) : '';
  const med = (k.medarbejdere || []).map((m) => esc(m.navn)).join(', ');

  return `<header class="page-h">
      <p class="eyebrow">Organisation</p>
      <h1>Virksomhed og organisation</h1>
      <p>Oplysningerne er hentet fra KLS version 0.3 af 8.12.2026. Gule felter rettes under Udfyld KLS.</p>
    </header>
    <section class="card">
      <header class="card-h"><h2>Virksomhedens data</h2></header>
      <table class="def">
        ${defRows([
          ['Virksomhed', COMPANY.navn],
          ['CVR', COMPANY.cvr],
          ['Adresse', `${COMPANY.adresse}, ${COMPANY.postnr} ${COMPANY.by}`],
          ['Virksomhedsform', COMPANY.form],
          ['Telefon', COMPANY.telefon],
          ['E-mail', COMPANY.email],
          ['Geografisk område', COMPANY.omraade],
          ['AUT-nr.', COMPANY.aut],
          ['Hjemmeside', svarTekst(1, state)],
          ['Typiske kunder', svarTekst(2, state)],
        ])}
      </table>
      <p class="note">Data skal stemme med CVR og med afgørelsen om autorisation. CPR-nummer skrives ikke her. Det oplyses kun i ansøgningen på Virk.</p>
    </section>
    <section class="card">
      <header class="card-h"><h2>Organisation</h2><a href="#/kls">Ret åbne felter</a></header>
      <table class="def">
        ${defRows([
          ['Direktør / ejer', COMPANY.direktor],
          ['KLS-ansvarlig', COMPANY.klsa],
          ['Fagligt ansvarlig', COMPANY.fa],
          ['Stedfortræder', COMPANY.stedfortraeder],
          ['Arbejdsleder / formand', leder],
          ['Administration', admin],
        ])}
        ${defRowHtml('Medarbejdere i skemaet', med || '<span class="muted">Ikke udfyldt</span>')}
      </table>
    </section>
    <div class="split">
      <section class="card">
        <header class="card-h"><h2>Fagligt ansvarlig</h2></header>
        <ul class="plain">
          <li>Ole Christian Quitzau, medejer. Tilknytning mindst 30 timer om ugen.</li>
          <li>AMU 22907, bevis ${esc(COMPANY.amu22907)}.</li>
          <li>AMU 22276, autorisationsprøve ${esc(COMPANY.amu22276)}.</li>
          <li>${esc(COMPANY.faStatus)}</li>
          <li>Slutevaluering og frigivelse udføres af den fagligt ansvarlige.</li>
          <li>Stedfortræder ved kort fravær: Federico Orlandi, AMU 22907${federicoDato ? `, bevis ${esc(federicoDato)}` : ', bevisdato mangler'}. Han er ikke godkendt fagligt ansvarlig.</li>
        </ul>
      </section>
      <section class="card">
        <header class="card-h"><h2>Kontrolinstans</h2></header>
        <p class="lead-name">${esc(COMPANY.kiNavn)}</p>
        <p>${esc(COMPANY.kiAdresse)}<br>Tlf. ${esc(COMPANY.kiTlf)}<br>CVR ${esc(COMPANY.kiCvr)}</p>
        <p>${linkHtml(COMPANY.kiWeb, 'www.byggekvalitet.dk')}</p>
        <table class="def">
          ${defRows([
            ['Kontaktperson', svarTekst(19, state)],
            ['Aftale', svarTekst(20, state)],
          ])}
        </table>
        <p class="note">Byggeriets Kvalitetskontrol A/S står på Sikkerhedsstyrelsens liste over godkendte kontrolinstanser med området nedrivning af asbest. Set 8.12.2026 ifølge KLS.</p>
      </section>
    </div>
    <section class="card">
      <header class="card-h"><h2>Gyldighedsområde</h2></header>
      <p>Virksomheden søger autorisation til nedrivning af asbestholdigt materiale. Arbejdet udføres for private og offentlige bygherrer i hele Danmark.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Opgavetype</th><th>Valg</th><th>Zenkos opgaver</th></tr></thead>
          <tbody>
            <tr><td>Indvendig støvende asbestarbejde</td><td>Ja</td><td>Nedrivning af fliser og fliseklæb samt gulvbelægning (vinyl, lim, undergulv, afretningslag)</td></tr>
            <tr><td>Indvendig mindre støvende asbestarbejde</td><td>Vurderes pr. sag</td><td>Indendørs arbejde planlægges som udgangspunkt som støvende</td></tr>
            <tr><td>Udvendig støvende asbestarbejde</td><td>Ja</td><td>Tag: eternit bølgeplader og eternitskifer (skifer altid som støvende affald)</td></tr>
            <tr><td>Udvendig mindre støvende asbestarbejde</td><td>Ja</td><td>Tag: hele bølgeplader, der tages ned uden at knække</td></tr>
            <tr><td>Forsegling og vedligehold</td><td>Ikke omfattet</td><td></td></tr>
            <tr><td>Rydning af brandtomt med asbest</td><td>Ikke omfattet</td><td></td></tr>
          </tbody>
        </table>
      </div>
      <p class="note">KLS'en fastlægger, at alle tagsager planlægges med åndedrætsværn, anmeldelse samt bad og to omklædningsrum, også når pladerne ikke knækker.</p>
    </section>
    <section class="card">
      <header class="card-h"><h2>Kvalitet</h2></header>
      <p>Zenko vil opfylde lovkrav, aftaler og fagets standarder. Ingen må udsættes for asbeststøv på grund af arbejdet. Negative tilbagemeldinger fra kunder følges op.</p>
      <ul class="plain">
        <li>Hver autorisationskrævende opgave har dokumenteret tilsyn og slutevaluering (bilag 08).</li>
        <li>Der er adgang til gældende regelgrundlag (bilag 02).</li>
        <li>Fejl, som virksomheden har begået, udbedres uden unødig forsinkelse.</li>
      </ul>
    </section>
    <section class="card">
      <header class="card-h"><h2>Opbevaringstider i KLS</h2></header>
      <p>Lovens minimum for KLS og dokumentation er 5 år. Længere tider er kursets og Zenkos eget valg.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Mappe</th><th>Tid</th><th>Grundlag</th></tr></thead>
          <tbody>
            ${opbevaring.map((row) => `<tr><td>${esc(row[0])}</td><td>${esc(row[1])}</td><td>${esc(row[2])}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="note">Asbestprotokol og helbredsoplysninger gemmes adskilt fra KLS med begrænset adgang. De ligger ikke i denne portal.</p>
    </section>`;
}

const opbevaring = [
  ['Dokumentation for autorisation og godkendelse af FA', 'Uendeligt', 'Zenkos valg'],
  ['Gældende KLS inkl. bilag', '5 år', 'BEK 725 § 3, stk. 3'],
  ['Udgået KLS inkl. bilag', '5 år', 'BEK 725 § 3, stk. 3'],
  ['Sagsdokumentation (bilag 01, 05, 08, 08A, 08B, 10, 11)', '10 år', 'Minimum 5 år. 10 år er kursets valg'],
  ['Afvigelsesbehandling (bilag 07)', '10 år', 'Minimum 5 år'],
  ['Ledelsens evaluering (bilag 06)', '5 år', 'BEK 725 bilag 1, IV.4'],
  ['Klager og reklamationer', '10 år', 'Kursets valg'],
  ['Uddannelsesbeviser, kopi', '5 år', 'BEK 725 bilag 1, IV.1'],
  ['Eftersyn og servicerapporter (bilag 04)', '5 år', 'Kursets valg'],
  ['Rapporter fra kontrolinstansen', '5 år', 'BEK 725 bilag 1, IV.5.b'],
  ['Lejeaftaler (bilag 09)', '5 år', 'BEK 725 bilag 1, IV.5.c'],
  ['Asbestprotokol', 'Mindst 40 år efter udsættelsens ophør', 'BEK 1328 § 39, stk. 5. Fra 1.1.2027: BEK 1002 § 39, stk. 5'],
  ['Lovgivnings- og vejledningsmateriale', 'Uendeligt', 'Kursets valg'],
];
