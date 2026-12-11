import { COMPANY, OPBEVARING, REGLER, UDSTYR, svarTekst, visDato } from '../model.js';
import { defRows, esc, linkHtml, textInput } from '../format.js';

export function renderVirksomhed(state) {
  const k = state.kls;
  const admin = k.admin === 'ja' ? k.adminNavn : k.admin === 'ingen' ? 'Ingen i organisationsplanen' : '';
  const leder = k.arbejdsleder === 'ja'
    ? `${k.arbejdslederNavn}${k.arbejdslederOpgaver ? `. ${k.arbejdslederOpgaver}` : ''}`
    : k.arbejdsleder === 'ingen' ? 'Ingen' : '';
  const federicoDato = k.federicoDato ? visDato(k.federicoDato) : COMPANY.federicoAmu;

  return `<header class="page-h">
      <p class="eyebrow">Organisation</p>
      <h1>Virksomhed og organisation</h1>
      <p>Oplysningerne følger KLS, gældende fra ${esc(COMPANY.dato)}.</p>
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
          ['Portal', svarTekst(1, state) || COMPANY.portal],
          ['Kunder', svarTekst(2, state)],
          ['Grundlag', COMPANY.grundlag],
        ])}
      </table>
    </section>
    <section class="card">
      <header class="card-h"><h2>Organisation</h2></header>
      <table class="def">
        ${defRows([
          ['Direktør', COMPANY.direktor],
          ['KLS-ansvarlig', COMPANY.klsa],
          ['Fagligt ansvarlig', `${COMPANY.fa}, ${COMPANY.faTimer.toLowerCase()}`],
          ['Stedfortræder', `${COMPANY.stedfortraeder}, niveau ${COMPANY.federicoNiveau}`],
          ['Arbejdsleder / formand', leder],
          ['Administration', admin],
        ])}
      </table>
      <ul class="plain">
        <li>Direktør (Federico Orlandi) har det overordnede ansvar for driften, herunder ressourcer til KLS, udstyr, uddannelse og kontrolinstans, og for at Sikkerhedsstyrelsen straks underrettes ved ændringer i autorisationsforholdene.</li>
        <li>Fagligt ansvarlig (Ole Christian Quitzau) har det faglige ansvar for alt autorisationskrævende arbejde og er tilknyttet virksomheden minimum 30 timer ugentligt. FA bemander opgaver, instruerer, fører tilsyn, godkender slutevalueringer og kan standse eller udskyde et arbejde.</li>
        <li>KLS-ansvarlig (Ole Christian Quitzau) holder KLS opdateret, tilgængeligt og implementeret og står for den årlige ledelsesevaluering og opfølgning på ekstern efterprøvning.</li>
        <li>Stedfortræder ved kortvarigt fravær (Federico Orlandi) dækker efter FA's anvisning. Slutevaluering og frigivelse udføres altid af FA. Ved fravær ud over 6 uger i træk underrettes Sikkerhedsstyrelsen straks.</li>
      </ul>
    </section>
    <div class="split">
      <section class="card">
        <header class="card-h"><h2>Fagligt ansvarlig</h2></header>
        <ul class="plain">
          <li>${esc(COMPANY.fa)}. Niveau ${esc(COMPANY.oleNiveau)}. ${esc(COMPANY.faTimer)}.</li>
          <li>AMU 22907, bevis udstedt ${esc(COMPANY.amu22907)}.</li>
          <li>AMU 22276, bevis udstedt ${esc(COMPANY.amu22276)}.</li>
          <li>Slutevaluering og frigivelse udføres af den fagligt ansvarlige.</li>
          <li>Stedfortræder ved kort fravær: ${esc(COMPANY.stedfortraeder)}, direktør, AMU 22907, bevis ${esc(federicoDato)}, niveau ${esc(COMPANY.federicoNiveau)}. Slutevaluering og frigivelse udføres af FA.</li>
        </ul>
      </section>
      <section class="card">
        <header class="card-h"><h2>Kontrolinstans</h2></header>
        <p class="lead-name">${esc(COMPANY.kiNavn)}</p>
        <p>${esc(COMPANY.kiAdresse)}<br>Tlf. ${esc(COMPANY.kiTlf)}<br>CVR ${esc(COMPANY.kiCvr)}</p>
        <p>${linkHtml(COMPANY.kiWeb, 'www.byggekvalitet.dk')}</p>
        <table class="def">
          ${defRows([
            ['Certificeringsaftale', COMPANY.kiAftale],
            ['Kontaktperson', svarTekst(19, state)],
            ['Aftale og forhåndsgodkendelse', svarTekst(20, state)],
          ])}
        </table>
        <p class="note">Kontrolinstansen forestår forhåndsgodkendelse, endelig godkendelse senest 1 år efter autorisation og løbende efterprøvning mindst hvert 2. år. KLSA følger op på anmærkninger.</p>
      </section>
    </div>
    <section class="card">
      <header class="card-h"><h2>Gyldighedsområde</h2></header>
      <p>KLS gælder for alt autorisationskrævende nedrivning af asbestholdigt materiale, herunder klargøring, rengøring og emballering af affald på arbejdsstedet. Arbejdet udføres i hele Danmark for private og offentlige bygherrer.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Opgavetype</th><th>Omfang</th></tr></thead>
          <tbody>
            <tr><td>Indvendigt asbestarbejde</td><td>Nedrivning af asbestholdige fliser, fliseklæb samt gulvbelægning (vinyl, lim, undergulv og afretningslag). Alle indvendige opgaver planlægges som støvende asbestarbejde.</td></tr>
            <tr><td>Udvendigt asbestarbejde</td><td>Nedtagning af asbestholdige tagplader (eternit bølgeplader og eternitskifer). Alle tagsager planlægges med åndedrætsværn, anmeldelse samt miljøvogn med bad og to omklædningsrum.</td></tr>
            <tr><td>Ikke omfattet</td><td>Forsegling og vedligehold samt rydning af brandtomter.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
    <section class="card">
      <header class="card-h"><h2>Kvalitetspolitik og kvalitetsmål</h2></header>
      <p>Zenko Danmark ApS leverer håndværksmæssigt korrekt arbejde uden at udsætte medarbejdere, kunder eller omgivelser for asbeststøv.</p>
      <ul class="plain">
        <li>100 % overholdelse af gældende lovgivning, myndighedskrav og kundeaftaler.</li>
        <li>Dokumenteret forundersøgelse, arbejdsplan, tilsyn og slutevaluering på samtlige sager.</li>
        <li>Løbende opdatering af FA's og medarbejdernes faglige kompetencer.</li>
        <li>Hurtig og effektiv udbedring samt læring ved enhver afvigelse eller reklamation.</li>
      </ul>
    </section>
    <section class="card">
      <header class="card-h"><h2>Styring af ledelsessystemet</h2></header>
      <ul class="plain">
        <li>KLSA styrer versions- og revisionsnumre. Lovgrundlaget i bilag 02 gennemgås mindst én gang årligt, herunder overgangen til BEK 1002 pr. 1. januar 2027.</li>
        <li>FA registrerer kompetenceniveau 1 til 4 i bilag 03. Niveauet styrer instruktion og tilsyn.</li>
        <li>Udstyr efterses efter leverandørens anvisning og mindst én gang årligt. Lejet udstyr kontrolleres før ibrugtagning. Defekt udstyr mærkes straks DEFEKT og tages ud af drift.</li>
        <li>Ledelsens evaluering afholdes årligt i december med direktøren og FA/KLSA efter bilag 06. Der tages stikprøve af mindst to afsluttede sager.</li>
        <li>Afvigelser, klager og anmærkninger skrives på bilag 07. FA fastlægger korrektion og korrigerende handling.</li>
        <li>Indlejet arbejdskraft kræver skriftlig lejeaftale (bilag 09) før opstart. Underentreprenører må kun bruges, hvis de har egen asbestautorisation.</li>
      </ul>
    </section>
    <section class="card">
      <header class="card-h"><h2>Sagsstyring</h2></header>
      <ul class="plain">
        <li>Forundersøgelse på bilag 01 og bilag 05. Ved tvivl udtager FA materialeprøver til akkrediteret laboratorium. Fliser og gulv: hvert lag. Tag: tagplader og loftrum. Resultaterne ligger på pladsen.</li>
        <li>FA udarbejder sagsspecifik APV og arbejds- og rengøringsplan (bilag 11).</li>
        <li>Arbejdet anmeldes til Arbejdstilsynet via Virk, så vidt muligt senest 3 dage før opstart. Intern kopi gemmes som bilag 10. Arbejdet starter først, når bygherrens kvittering for affaldsanmeldelse foreligger, og ved mere end 1 ton også kommunal tilladelse.</li>
        <li>FA bemander ud fra bilag 03 og holder opstartsmøde. Medarbejderne kvitterer på bilag 08A (tag) eller bilag 08B (indvendigt). Tilsyn føres ved opstart, dagligt og ved ændringer.</li>
        <li>Asbestaffald befugtes efter behov, emballeres i lukkede, mærkede asbestsække eller big bags, opbevares aflåst og bortskaffes efter kommunens anvisning.</li>
        <li>Indvendig slutrengøring sker i to omgange med 24 timers drift af HEPA 13-luftrenser mellem hver omgang samt udluftning. Kvaliteten kontrolleres ved geltapeprøve eller luftmåling. Grænseværdi 0,003 fiber/cm³.</li>
        <li>FA frigiver først området og tillader nedtagning af sluse og afskærmning, når kvalitetskontrollen er godkendt. Derefter udfyldes bilag 08, asbestprotokollen opdateres, og sagen arkiveres.</li>
      </ul>
    </section>
    <section class="card">
      <header class="card-h"><h2>Udstyr og værnemidler</h2></header>
      <p>Listen følger bilag 04. Supplerende bemærkning: udstyr mærket DEFEKT må ikke bruges.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Type</th><th>Fabrikat / model</th><th>Ejes / lejes</th><th>Eftersyn og bemærkning</th></tr></thead>
          <tbody>
            ${UDSTYR.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>
    <section class="card">
      <header class="card-h"><h2>Kompetencer</h2></header>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Navn</th><th>Bevis</th><th>Niveau</th></tr></thead>
          <tbody>
            <tr><td>${esc(COMPANY.fa)} (FA)</td><td>AMU 22907, ${esc(COMPANY.amu22907)}. AMU 22276, ${esc(COMPANY.amu22276)}.</td><td>${esc(COMPANY.oleNiveau)} på indvendigt og udvendigt arbejde og på proces- og slutevaluering. Forsegling er ikke omfattet.</td></tr>
            <tr><td>${esc(COMPANY.stedfortraeder)} (stedfortræder)</td><td>AMU 22907, ${esc(COMPANY.federicoAmu)}.</td><td>${esc(COMPANY.federicoNiveau)}. Arbejder efter instruktion. Tilsyn er nødvendigt.</td></tr>
            ${(k.medarbejdere || []).filter((m) => m.id !== 'ole' && m.id !== 'federico').map((m) => `<tr><td>${esc(m.navn || 'Ny medarbejder')}</td><td>${esc([m.stilling, m.bevis].filter(Boolean).join('. '))}</td><td></td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <ul class="plain compact">
        <li>Niveau 4: fagligt ansvarlig. Kan planlægge og udføre selvstændigt uden instruktion og uden tilsyn.</li>
        <li>Niveau 3: faglært med stor erfaring. Instruktion efter behov. Tilsyn kan være nødvendigt. Kan være stedfortræder for FA på arbejdsstedet.</li>
        <li>Niveau 2: faglært med mindre erfaring. Arbejder efter instruktion. Tilsyn er nødvendigt.</li>
        <li>Niveau 1: uden erfaring. Må ikke arbejde selvstændigt. Instruktion og tilsyn er nødvendigt.</li>
      </ul>
      ${medarbejderliste(k)}
    </section>
    <section class="card">
      <header class="card-h"><h2>Regelgrundlag</h2></header>
      <p>KLSA gennemgår bilag 02 mindst én gang årligt. Udvalgte regler:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Regel</th><th>Emne</th><th>Status</th></tr></thead>
          <tbody>
            ${REGLER.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="note">Paragraffer i sagsbilagene henviser til BEK 1328. Fra 1.1.2027 gælder BEK 1002, hvor numrene fra § 8 og frem er én lavere.</p>
    </section>
    <section class="card">
      <header class="card-h"><h2>Opbevaringstider</h2></header>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Materiale</th><th>Tid</th></tr></thead>
          <tbody>
            ${OPBEVARING.map((row) => `<tr><td>${esc(row[0])}</td><td>${esc(row[1])}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="note">Asbestprotokol og helbredsoplysninger gemmes adskilt fra KLS med begrænset adgang. De ligger ikke i denne portal.</p>
    </section>`;
}

function medarbejderliste(k) {
  const ekstra = (k.medarbejdere || []).filter((m) => m.id !== 'ole' && m.id !== 'federico');
  return `<div id="medarbejdere">
      <h3 class="check-h">Tilføj medarbejder</h3>
      <p class="help">Bilag 03. Nye medarbejdere kommer med på kompetencelisten.</p>
      ${ekstra.length ? `<div class="people">${ekstra.map((m) => person(m)).join('')}</div>` : ''}
      <div class="row-actions noprint">
        <button type="button" class="btn btn-ghost" data-action="add-med">Tilføj medarbejder</button>
      </div>
    </div>`;
}

function person(m) {
  return `<article class="person">
    <header>
      <strong>${esc(m.navn || 'Ny medarbejder')}</strong>
      <button type="button" class="btn btn-danger noprint" data-action="del-med" data-id="${esc(m.id)}">Fjern</button>
    </header>
    ${textInput({ label: 'Navn', bind: `med:${m.id}:navn`, value: m.navn })}
    ${textInput({ label: 'Stilling eller fag', bind: `med:${m.id}:stilling`, value: m.stilling })}
    ${textInput({ label: 'AMU-bevis og dato', bind: `med:${m.id}:bevis`, value: m.bevis, placeholder: 'Fx AMU 22907, dato' })}
  </article>`;
}
