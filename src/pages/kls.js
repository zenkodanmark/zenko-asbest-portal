import { GULE, MAANEDER, NIVEAU_KOLONNER, SEKTIONER } from '../model.js';
import { areaInput, checkInput, esc, pdfHref, radioGroup, selectInput, textInput } from '../format.js';

const spoergsmaal = Object.fromEntries(GULE.map((felt) => [felt.nr, felt.spoergsmaal]));

export function renderKls(state) {
  const k = state.kls;
  return `<header class="page-h">
      <p class="eyebrow">Afsnit 3.1</p>
      <h1>Udfyld KLS-data</h1>
      <p>28 gule felter fra KLS version 0.3. Svarene gemmes i denne browser og kan eksporteres til JSON og CSV, så de kan lægges ind i næste udgave. <a href="${esc(pdfHref())}" target="_blank" rel="noopener">Se håndbogen (PDF)</a>.</p>
    </header>
    ${SEKTIONER.map((sektion) => `<section class="card" id="${esc(sektion.id)}">
      <header class="card-h">
        <h2>${esc(sektion.titel)}</h2>
        <span class="badge badge-draft" data-count="${sektion.nrs.join(',')}">0 af ${sektion.nrs.length}</span>
      </header>
      <div class="stack">
        ${sektion.nrs.map((nr) => felt(nr, k)).join('')}
      </div>
    </section>`).join('')}`;
}

function wrap(nr, body) {
  return `<div class="felt gul" data-felt="${nr}"><p class="felt-nr">Felt ${nr}</p>${body}</div>`;
}

function felt(nr, k) {
  switch (nr) {
    case 1:
      return wrap(1, textInput({ label: 'Hjemmeside', help: spoergsmaal[1], bind: 'kls:hjemmeside', value: k.hjemmeside, placeholder: 'Adresse, eller Ingen' }));
    case 2:
      return wrap(2, areaInput({ label: 'Typiske kunder', help: spoergsmaal[2], bind: 'kls:typiskeKunder', value: k.typiskeKunder }));
    case 3:
      return wrap(3, `${radioGroup({ label: 'Arbejdsleder eller formand', bind: 'kls:arbejdsleder', value: k.arbejdsleder, options: [{ value: 'ingen', label: 'Ingen' }, { value: 'ja', label: 'Ja' }] })}
        <p class="help">${esc(spoergsmaal[3])}</p>
        <div data-show="arbejdsleder=ja" ${k.arbejdsleder === 'ja' ? '' : 'hidden'}>
          ${textInput({ label: 'Navn', bind: 'kls:arbejdslederNavn', value: k.arbejdslederNavn })}
          ${areaInput({ label: 'Opgaver, der er delegeret', bind: 'kls:arbejdslederOpgaver', value: k.arbejdslederOpgaver })}
        </div>`);
    case 4:
      return wrap(4, `<p class="help">${esc(spoergsmaal[4])}</p>
        <div id="medarbejdere" class="people">
          ${k.medarbejdere.map((m) => person(m)).join('')}
        </div>
        <button type="button" class="btn btn-ghost noprint" data-action="add-med">Tilføj medarbejder</button>
        ${radioGroup({ label: 'Er listen komplet?', bind: 'kls:medarbejdereKomplet', value: k.medarbejdereKomplet, options: [{ value: 'ja', label: 'Ja, listen er komplet' }, { value: 'nej', label: 'Nej, der mangler personer' }] })}`);
    case 5:
      return wrap(5, `${radioGroup({ label: 'Administration', bind: 'kls:admin', value: k.admin, options: [{ value: 'ingen', label: 'Ingen' }, { value: 'ja', label: 'Ja' }] })}
        <p class="help">${esc(spoergsmaal[5])}</p>
        <div data-show="admin=ja" ${k.admin === 'ja' ? '' : 'hidden'}>
          ${textInput({ label: 'Navn', bind: 'kls:adminNavn', value: k.adminNavn })}
        </div>`);
    case 6:
      return wrap(6, `<p class="help">${esc(spoergsmaal[6])}</p>
        <div class="grid-2">
          ${textInput({ label: 'Dato på beviset', bind: 'kls:federicoDato', value: k.federicoDato, type: 'date' })}
          ${radioGroup({ label: 'Bestod han prøven?', bind: 'kls:federicoBestaaet', value: k.federicoBestaaet, options: [{ value: 'ja', label: 'Ja' }, { value: 'nej', label: 'Nej' }] })}
        </div>
        <p class="note">Læg en kopi af beviset i KLS. Filen sættes ind som delingslink under Dokumenter, bilag 03.</p>`);
    case 7:
      return wrap(7, areaInput({ label: 'Hvor dokumenter opbevares', help: spoergsmaal[7], bind: 'kls:opbevaring', value: k.opbevaring, placeholder: 'Fx OneDrive, mappe KLS' }));
    case 8:
      return wrap(8, areaInput({ label: 'Backup', help: spoergsmaal[8], bind: 'kls:backup', value: k.backup }));
    case 9:
      return wrap(9, `<p class="help">${esc(spoergsmaal[9])}</p>
        <p class="note">Bilag 05, 08, 08A, 08B, 10 og 11 tages i brug på første sag. Kontrolinstansen skal ved ansøgning om forhåndsgodkendelse have at vide, hvilke dele der endnu ikke er implementeret.</p>
        ${textInput({ label: 'Dato for ibrugtagning', bind: 'kls:klsStart', value: k.klsStart, type: 'date' })}
        ${radioGroup({ label: 'Er alle dele i brug?', bind: 'kls:klsDele', value: k.klsDele, options: [{ value: 'alle', label: 'Ja, alle dele er i brug' }, { value: 'delvist', label: 'Nej, noget er ikke i brug endnu' }] })}
        <div data-show="klsDele=delvist" ${k.klsDele === 'delvist' ? '' : 'hidden'}>
          ${areaInput({ label: 'Hvad er ikke i brug endnu?', bind: 'kls:klsDeleTekst', value: k.klsDeleTekst })}
        </div>`);
    case 10:
      return wrap(10, `${areaInput({ label: 'Læge eller klinik', help: spoergsmaal[10], bind: 'kls:helbred', value: k.helbred })}
        <p class="note">Ansatte skal have adgang til helbredsundersøgelse før asbestarbejde og om nødvendigt mindst hvert 3. år. Portalen gemmer ikke diagnoser, CPR-nummer eller asbestprotokol.</p>`);
    case 11:
      return wrap(11, `<p class="help">${esc(spoergsmaal[11])}</p>
        <p class="note">H-støvsugeren ejes af Zenko. Daglig kontrol af filter, slange og kontrolanordning. Ikke til vådt materiale.</p>
        <div class="grid-2">
          ${textInput({ label: 'Fabrikat', bind: 'kls:hFabrikat', value: k.hFabrikat })}
          ${textInput({ label: 'Model', bind: 'kls:hModel', value: k.hModel })}
          ${textInput({ label: 'Serienummer', bind: 'kls:hSerie', value: k.hSerie })}
          ${textInput({ label: 'Seneste filterskift eller eftersyn', bind: 'kls:hEftersyn', value: k.hEftersyn })}
        </div>`);
    case 12:
      return wrap(12, `${radioGroup({ label: 'Luftrenser', bind: 'kls:luftStatus', value: k.luftStatus, options: [{ value: 'ejes', label: 'Ejes' }, { value: 'lejes', label: 'Lejes' }] })}
        <p class="help">${esc(spoergsmaal[12])}</p>
        <p class="note">Undertryk og afkast til det fri. Kursusmaterialet, som KLS'en henviser til, anbefaler ca. 10 luftskift i timen.</p>
        ${areaInput({ label: 'Leverandør og model', bind: 'kls:luftTekst', value: k.luftTekst })}`);
    case 13:
      return wrap(13, `${radioGroup({ label: 'Sluse og miljøvogn', bind: 'kls:sluseStatus', value: k.sluseStatus, options: [{ value: 'ejes', label: 'Ejes' }, { value: 'bygger', label: 'Bygger selv' }, { value: 'lejes', label: 'Lejes' }] })}
        <p class="help">${esc(spoergsmaal[13])}</p>
        <p class="note">3-kammerslusen skal være hel, tæt og med synligt undertryk. Miljøvognen har bad og to omklædningsrum i umiddelbar nærhed. Badet skal bruges.</p>
        ${areaInput({ label: 'Leverandør, eller hvordan den skaffes', bind: 'kls:sluseTekst', value: k.sluseTekst })}`);
    case 14:
      return wrap(14, areaInput({ label: 'Åndedrætsværn', help: spoergsmaal[14], bind: 'kls:aandedraet', value: k.aandedraet }));
    case 15:
      return wrap(15, areaInput({ label: 'Dragter, handsker og fodtøj', help: spoergsmaal[15], bind: 'kls:dragter', value: k.dragter }));
    case 16:
      return wrap(16, areaInput({ label: 'Stillads, lift og faldsikring', help: spoergsmaal[16], bind: 'kls:stillads', value: k.stillads }));
    case 17:
      return wrap(17, `${areaInput({ label: 'Serviceintervaller', help: spoergsmaal[17], bind: 'kls:service', value: k.service })}
        <p class="note">KLS'en: udstyret efterses efter leverandørens anvisning og mindst én gang om året. Nyt eller lejet udstyr kontrolleres før brug. Defekt udstyr mærkes DEFEKT.</p>`);
    case 18:
      return wrap(18, `${selectInput({
        label: 'Måned',
        help: spoergsmaal[18],
        bind: 'kls:evalMaaned',
        value: k.evalMaaned,
        options: [{ value: '', label: 'Vælg måned' }, ...MAANEDER.map((navn, i) => ({ value: String(i + 1), label: navn.charAt(0).toUpperCase() + navn.slice(1) }))],
      })}
        <p class="note">Ledelsens evaluering udføres mindst én gang om året, så KLS fortsat er egnet, effektivt og opdateret. Referatet skrives på bilag 06.</p>`);
    case 19:
      return wrap(19, textInput({ label: 'Kontaktperson', help: spoergsmaal[19], bind: 'kls:kiKontakt', value: k.kiKontakt, placeholder: 'Navn, mail eller telefon' }));
    case 20:
      return wrap(20, `<p class="help">${esc(spoergsmaal[20])}</p>
        <div class="grid-2">
          ${textInput({ label: 'Dato for aftale', bind: 'kls:kiAftale', value: k.kiAftale, type: 'date' })}
          ${textInput({ label: 'Dato for forhåndsgodkendelse', bind: 'kls:kiForhaand', value: k.kiForhaand, type: 'date' })}
        </div>
        ${checkInput({ label: 'Dato for forhåndsgodkendelse er ikke aftalt endnu', bind: 'kls:kiForhaandIkke', checked: k.kiForhaandIkke })}`);
    case 21:
      return wrap(21, `${radioGroup({ label: 'Underleverandører eller indlejet personale', bind: 'kls:underlev', value: k.underlev, options: [{ value: 'nej', label: 'Nej' }, { value: 'ja', label: 'Ja' }] })}
        <p class="help">${esc(spoergsmaal[21])}</p>
        <p class="note">Indleje kræver en skriftlig lejeaftale (bilag 09), før personen udfører arbejde. Underentreprenører, der selv udfører autorisationskrævende nedrivning, skal have egen autorisation.</p>
        <div data-show="underlev=ja" ${k.underlev === 'ja' ? '' : 'hidden'}>
          ${areaInput({ label: 'Hvem?', bind: 'kls:underlevHvem', value: k.underlevHvem })}
        </div>`);
    case 22:
      return wrap(22, areaInput({ label: 'Hvem udtager prøver?', help: spoergsmaal[22], bind: 'kls:proevetager', value: k.proevetager }));
    case 23:
      return wrap(23, textInput({ label: 'Laboratorium', help: spoergsmaal[23], bind: 'kls:laboratorium', value: k.laboratorium }));
    case 24:
      return wrap(24, areaInput({ label: 'Transportør og modtager', help: spoergsmaal[24], bind: 'kls:affaldNavn', value: k.affaldNavn }));
    case 25:
      return wrap(25, areaInput({ label: 'Emballage', help: spoergsmaal[25], bind: 'kls:emballage', value: k.emballage }));
    case 26:
      return wrap(26, `${areaInput({ label: 'Minimumsfrekvens', help: spoergsmaal[26], bind: 'kls:tilsyn', value: k.tilsyn })}
        <p class="note">KLS'ens ramme er tilsyn ved opstart, den frekvens du skriver her, ekstra tilsyn ved ændringer eller hændelser, og slutevaluering ved afslutning.</p>`);
    case 27:
      return wrap(27, `<p class="help">${esc(spoergsmaal[27])}</p>
        <p class="note">Niveauerne følger bilag 03. Forsegling og vedligehold er ikke omfattet. Niveauet styrer instruktion og tilsyn. Alle, der deltager i autorisationskrævende nedrivning, skal have gyldigt asbestbevis.</p>
        <ul class="plain compact">
          <li>Niveau 4: planlægger og udfører selvstændigt, som fagligt ansvarlig.</li>
          <li>Niveau 3: fornøden baggrund, kan arbejde uden tilsyn.</li>
          <li>Niveau 2: begrænset baggrund, arbejder efter instruktion, tilsyn nødvendigt.</li>
          <li>Niveau 1: uden erfaring, må ikke arbejde selvstændigt.</li>
        </ul>
        <div class="table-wrap">
          <table class="levels">
            <thead><tr><th>Medarbejder</th>${NIVEAU_KOLONNER.map(([, label]) => `<th>${esc(label)}</th>`).join('')}</tr></thead>
            <tbody>
              ${k.medarbejdere.map((m) => `<tr>
                <th>${esc(m.navn || 'Uden navn')}</th>
                ${NIVEAU_KOLONNER.map(([col]) => `<td><select data-bind="med:${esc(m.id)}:niveau:${col}" aria-label="${esc(col)} for ${esc(m.navn || 'medarbejder')}">
                  <option value="">Vælg</option>
                  ${[1, 2, 3, 4].map((n) => `<option value="${n}" ${m.niveauer?.[col] === String(n) ? 'selected' : ''}>${n}</option>`).join('')}
                </select></td>`).join('')}
              </tr>`).join('')}
            </tbody>
          </table>
        </div>`);
    case 28:
      return wrap(28, `${radioGroup({ label: 'Genbrugsarbejdstøj', bind: 'kls:vaskeri', value: k.vaskeri, options: [{ value: 'nej', label: 'Nej' }, { value: 'ja', label: 'Ja, det skal vaskes' }] })}
        <p class="help">${esc(spoergsmaal[28])}</p>
        <div data-show="vaskeri=ja" ${k.vaskeri === 'ja' ? '' : 'hidden'}>
          ${textInput({ label: 'Vaskeri', bind: 'kls:vaskeriNavn', value: k.vaskeriNavn })}
        </div>
        <p class="note">Hvis genbrugstøj bruges, transporteres det i lukket, mærket emballage.</p>`);
    default:
      return '';
  }
}

function person(m) {
  const fast = m.fast === true;
  return `<article class="person">
    <header>
      <strong>${esc(m.navn || 'Ny medarbejder')}</strong>
      ${fast ? '<span class="badge badge-navy">I KLS</span>' : `<button type="button" class="btn btn-danger noprint" data-action="del-med" data-id="${esc(m.id)}">Fjern</button>`}
    </header>
    ${textInput({ label: 'Navn', bind: `med:${m.id}:navn`, value: m.navn })}
    ${textInput({ label: 'Stilling eller fag', bind: `med:${m.id}:stilling`, value: m.stilling })}
    ${m.id === 'federico'
      ? '<p class="help">Dato og prøve for AMU 22907 står i felt 6.</p>'
      : textInput({ label: 'AMU-bevis og dato', bind: `med:${m.id}:bevis`, value: m.bevis, placeholder: 'Fx AMU 22907, dato' })}
  </article>`;
}
