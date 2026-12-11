import { BILAG_05, BILAG_08, BILAG_08A, BILAG_08B } from '../checklists.js';
import {
  COMPANY, STATUS_LABEL, TYPE_LABEL, checkCount, sagsnrForslag, skemaForType, visDato,
} from '../model.js';
import { areaInput, checkInput, checkList, demoPlakatHref, demoSagHref, esc, radioGroup, selectInput, textInput } from '../format.js';

const TABS = [
  ['stamdata', 'Stamdata'],
  ['aftale', 'Aftale'],
  ['anmeldelse', 'Anmeldelse AT'],
  ['affald', 'Affald'],
  ['forundersogelse', 'Forundersøgelse'],
  ['arbejdsplan', 'Arbejdsplan'],
  ['tilsyn', 'Tilsyn'],
  ['slut', 'Slutevaluering'],
  ['afvigelser', 'Afvigelser'],
  ['frigivelse', 'Frigivelse'],
];

export function renderSager(state) {
  return `<header class="page-h">
      <p class="eyebrow">Sagsdokumentation</p>
      <h1>Sager</h1>
      <p>Hver sag samler aftale, anmeldelse, tjeklister, tilsyn, slutevaluering og frigivelse. Data bliver i denne browser.</p>
    </header>
    <section class="card card-demo">
      <header class="card-h"><h2>Demosag, Ny Skolegade</h2><span class="badge badge-draft">DEMO</span></header>
      <p>Offentlig side uden kodeord, med alle demodokumenter og en QR-plakat. Den ligger ikke i denne browsers sagsliste.</p>
      <p><a href="${esc(demoSagHref())}">Åbn demosag</a> · <a href="${esc(demoPlakatHref())}">A4-plakat</a></p>
    </section>
    <div class="toolbar noprint">
      <input id="sag-soeg" data-filter="sager" type="search" placeholder="Søg adresse, nummer eller bygherre" aria-label="Søg i sager">
      <a class="btn btn-primary" href="#/sager/ny">Opret sag</a>
    </div>
    <section class="card">
      ${state.sager.length === 0 ? `<p class="empty">Ingen sager endnu. <a href="#/sager/ny">Opret den første sag</a>.</p>` : `<div class="table-wrap"><table class="responsive">
        <thead><tr><th>Sagsnr.</th><th>Adresse</th><th>Type</th><th>Status</th><th>Anmeldelse</th><th>Tilsyn</th><th></th></tr></thead>
        <tbody>
          ${state.sager.map((sag) => `<tr data-search="${esc(`${sag.sagsnr} ${sag.adresse} ${sag.postnr} ${sag.by} ${sag.bygherre}`.toLowerCase())}">
            <td data-label="Sagsnr."><a href="#/sager/${esc(sag.id)}/stamdata">${esc(sag.sagsnr || 'Uden nummer')}</a></td>
            <td data-label="Adresse">${esc([sag.adresse, sag.postnr, sag.by].filter(Boolean).join(', '))}</td>
            <td data-label="Type">${esc(TYPE_LABEL[sag.type] || '')}</td>
            <td data-label="Status"><span class="badge ${badgeKlasse(sag.status)}">${esc(STATUS_LABEL[sag.status])}</span></td>
            <td data-label="Anmeldelse">${sag.an?.virkDato ? esc(visDato(sag.an.virkDato)) : '<span class="muted">Mangler dato</span>'}</td>
            <td data-label="Tilsyn">${(sag.tilsyn || []).length}</td>
            <td data-label=""><a href="#/sager/${esc(sag.id)}/stamdata">Åbn</a></td>
          </tr>`).join('')}
        </tbody>
      </table></div>`}
    </section>`;
}

export function renderNySag(state) {
  const nr = sagsnrForslag(state.sager);
  return `<header class="page-h">
      <p class="eyebrow">Ny sag</p>
      <h1>Opret asbestsag</h1>
      <p>Sagsnummeret er internt. Det er ikke et myndighedsnummer.</p>
    </header>
    <form class="card form" id="ny-sag">
      <div class="grid-2">
        ${named('Sagsnr.', 'sagsnr', nr)}
        ${named('Bygherre eller kunde', 'bygherre', '')}
        ${named('Adresse', 'adresse', '', true)}
        ${named('Postnr.', 'postnr', '')}
        ${named('By', 'by', '')}
        <div class="field"><label for="ny-type">Type</label>
          <select id="ny-type" name="type">${Object.entries(TYPE_LABEL).map(([value, label]) => `<option value="${esc(value)}">${esc(label)}</option>`).join('')}</select>
        </div>
        ${named('Fra', 'fra', '', false, 'date')}
        ${named('Til', 'til', '', false, 'date')}
      </div>
      <p class="form-fejl" id="ny-fejl" role="alert"></p>
      <div class="row-actions">
        <button class="btn btn-primary" type="submit">Opret sag</button>
        <a class="btn btn-ghost" href="#/sager">Annuller</a>
      </div>
    </form>`;
}

function named(label, name, value, required = false, type = 'text') {
  return `<div class="field"><label for="ny-${name}">${esc(label)}</label>
    <input id="ny-${name}" name="${name}" type="${type}" value="${esc(value)}" ${required ? 'required' : ''}></div>`;
}

export function renderSag(state, id, tab) {
  const sag = state.sager.find((item) => item.id === id);
  if (!sag) {
    return `<section class="card"><h1>Sagen blev ikke fundet</h1><p><a href="#/sager">Tilbage til sager</a></p></section>`;
  }
  const aktiv = TABS.some(([key]) => key === tab) ? tab : 'stamdata';
  const mile = milesten(sag);
  return `<header class="page-h case-head">
      <div>
        <p class="eyebrow">Sag ${esc(sag.sagsnr || 'uden nummer')}</p>
        <h1>${esc(sag.adresse || 'Uden adresse')}</h1>
        <p>${esc(TYPE_LABEL[sag.type] || '')} · ${esc(periode(sag))}${sag.bygherre ? ` · ${esc(sag.bygherre)}` : ''}</p>
      </div>
      <span class="badge ${badgeKlasse(sag.status)}">${esc(STATUS_LABEL[sag.status])}</span>
    </header>
    <p class="miles noprint"><span class="miles-label">Fremdrift</span>${mile.map((item) => `<span class="${item.ok ? 'on' : ''}">${esc(item.label)}</span>`).join('')}</p>
    <nav class="tabs noprint" aria-label="Sag">
      ${TABS.map(([key, label]) => `<a href="#/sager/${esc(sag.id)}/${key}" ${key === aktiv ? 'aria-current="page"' : ''}>${esc(label)}</a>`).join('')}
    </nav>
    <section class="card">${indhold(sag, aktiv, state)}</section>
    <div class="row-actions noprint">
      <a class="btn btn-ghost" href="#/sager">Alle sager</a>
      <button type="button" class="btn btn-danger" data-action="del-sag" data-id="${esc(sag.id)}">Slet sag</button>
    </div>`;
}

function indhold(sag, tab, state) {
  const b = `sag:${sag.id}`;
  switch (tab) {
    case 'stamdata': return stamdata(sag, b, state);
    case 'aftale': return aftale(sag, b);
    case 'anmeldelse': return anmeldelse(sag, b);
    case 'affald': return affald(sag, b, state);
    case 'forundersogelse': return forundersogelse(sag, b);
    case 'arbejdsplan': return arbejdsplan(sag, b);
    case 'tilsyn': return tilsyn(sag, b);
    case 'slut': return slut(sag, b);
    case 'afvigelser': return afvigelser(sag, b);
    case 'frigivelse': return frigivelse(sag, b);
    default: return stamdata(sag, b, state);
  }
}

function stamdata(sag, b, state) {
  const frekvens = state.kls.tilsyn ? `<p class="note">Zenkos minimum i KLS: ${esc(state.kls.tilsyn)}</p>` : '';
  return `<h2>Stamdata</h2>
    <div class="grid-2">
      ${textInput({ label: 'Sagsnr. (internt)', bind: `${b}:str:sagsnr`, value: sag.sagsnr })}
      ${selectInput({ label: 'Status', bind: `${b}:status`, value: sag.status, options: Object.entries(STATUS_LABEL).map(([value, label]) => ({ value, label })) })}
      ${textInput({ label: 'Adresse', bind: `${b}:str:adresse`, value: sag.adresse })}
      ${textInput({ label: 'Postnr.', bind: `${b}:str:postnr`, value: sag.postnr })}
      ${textInput({ label: 'By', bind: `${b}:str:by`, value: sag.by })}
      ${selectInput({ label: 'Type', bind: `${b}:type`, value: sag.type, options: Object.entries(TYPE_LABEL).map(([value, label]) => ({ value, label })) })}
      ${textInput({ label: 'Områder på adressen', bind: `${b}:str:omraader`, value: sag.omraader })}
      ${textInput({ label: 'Bygherre eller kunde', bind: `${b}:str:bygherre`, value: sag.bygherre })}
      ${textInput({ label: 'Fra', bind: `${b}:str:fra`, value: sag.fra, type: 'date' })}
      ${textInput({ label: 'Til', bind: `${b}:str:til`, value: sag.til, type: 'date' })}
      ${textInput({ label: 'Materialer', bind: `${b}:str:materialer`, value: sag.materialer })}
      ${textInput({ label: 'Mængde', bind: `${b}:str:maengde`, value: sag.maengde })}
    </div>
    ${areaInput({ label: 'Kort beskrivelse', bind: `${b}:str:beskrivelse`, value: sag.beskrivelse })}
    ${frekvens}
    <p class="note">Tag bruger tilsynsskema 08A. Fliser og gulv bruger 08B. Skemaet vælges ud fra typen, når et tilsyn oprettes.</p>`;
}

function aftale(sag, b) {
  return `<h2>Bilag 01. Aftaleseddel</h2>
    <p class="help">Autoriseret virksomhed: ${esc(COMPANY.navn)}, CVR ${esc(COMPANY.cvr)}.</p>
    <div class="grid-2">
      ${textInput({ label: 'Entreprise', bind: `${b}:str:entreprise`, value: sag.entreprise })}
      ${textInput({ label: 'Dato for aftale', bind: `${b}:str:aftaleDato`, value: sag.aftaleDato, type: 'date' })}
    </div>
    ${checkInput({ label: 'Forundersøgelse vedlagt', bind: `${b}:bool:forundersogelseVedlagt`, checked: sag.forundersogelseVedlagt })}
    <h3 class="check-h">Aftalegrundlag</h3>
    ${checkInput({ label: 'AB 18', bind: `${b}:grundlag:ab18`, checked: sag.grundlag.ab18 })}
    ${checkInput({ label: 'AB-Forbruger', bind: `${b}:grundlag:abForbruger`, checked: sag.grundlag.abForbruger })}
    ${checkInput({ label: 'Entrepriseaftale eller andet skriftligt grundlag', bind: `${b}:grundlag:andet`, checked: sag.grundlag.andet })}
    ${radioGroup({
      label: 'Betaling',
      bind: `${b}:str:betaling`,
      value: sag.betaling,
      options: [
        { value: 'fast', label: 'Fast pris' },
        { value: 'regning', label: 'Regning' },
        { value: 'tilbud', label: 'Tilbud' },
      ],
    })}
    <div class="grid-2">
      ${textInput({ label: 'Pris, kr.', bind: `${b}:str:pris`, value: sag.pris })}
      ${textInput({ label: 'Moms 25 %, kr.', bind: `${b}:str:moms`, value: sag.moms })}
      ${textInput({ label: 'I alt, kr.', bind: `${b}:str:iAlt`, value: sag.iAlt })}
    </div>
    ${radioGroup({
      label: 'Betalingsbetingelser',
      bind: `${b}:str:betalingsbetingelse`,
      value: sag.betalingsbetingelse,
      options: [
        { value: 'aftale', label: 'Betaling efter aftalegrundlaget' },
        { value: '10dage', label: 'Fakturadato + 10 dage' },
      ],
    })}
    ${radioGroup({
      label: 'Sikkerhedsstillelse',
      bind: `${b}:str:sikkerhed`,
      value: sag.sikkerhed,
      options: [
        { value: 'aftale', label: 'Sikkerhed efter aftalegrundlaget' },
        { value: 'ingen', label: 'Sikkerhedsstillelse ikke aftalt' },
      ],
    })}
    <p class="note">Ved uenighed kan forbrugeren klage til Byggeriets Ankenævn, H.C. Andersens Boulevard 18, 1553 København V.</p>`;
}

function anmeldelse(sag, b) {
  const a = sag.an;
  return `<h2>Bilag 10. Anmeldelse til Arbejdstilsynet</h2>
    <p class="note">Intern kopi og tjekliste. Anmeldelsen sendes digitalt via Virk, før arbejdet begynder, så vidt muligt senest 3 dage før. Skemaet erstatter ikke anmeldelsen (BEK 1328 § 11 og § 12, fra 1.1.2027 BEK 1002 § 10 og § 11). Skriv ikke CPR-nummer.</p>
    <table class="def">
      <tr><th>1. Virksomhed, adresse og telefon</th><td>${esc(COMPANY.navn)}, ${esc(COMPANY.adresse)}, ${esc(COMPANY.postnr)} ${esc(COMPANY.by)}, tlf. ${esc(COMPANY.telefon)}</td></tr>
    </table>
    <div class="grid-2">
      ${textInput({ label: '2. Kontaktperson for arbejdet', bind: `${b}:an:kontakt`, value: a.kontakt })}
      ${textInput({ label: 'Telefon', bind: `${b}:an:telefon`, value: a.telefon })}
      ${textInput({ label: '4. Tidligste startdato', bind: `${b}:an:start`, value: a.start, type: 'date' })}
      ${textInput({ label: 'Forventet slutdato', bind: `${b}:an:slut`, value: a.slut, type: 'date' })}
      ${textInput({ label: '5. Forventet antal personer', bind: `${b}:an:antal`, value: a.antal })}
    </div>
    ${areaInput({ label: '3. Arbejdsstedets adresse og specifikke områder', bind: `${b}:an:omraader`, value: a.omraader })}
    ${areaInput({ label: '6. Personer med uddannelse og dato for seneste helbredsundersøgelse, hvis den er foretaget', help: 'Skriv ikke CPR-nummer eller diagnose.', bind: `${b}:an:personer`, value: a.personer })}
    ${areaInput({ label: '7. Asbesttype og mængde, hvis det kendes', bind: `${b}:an:asbesttype`, value: a.asbesttype })}
    ${areaInput({ label: '8. Arbejdets art, omfang, metoder og tekniske hjælpemidler', bind: `${b}:an:art`, value: a.art })}
    ${areaInput({ label: '9a. Hvordan spredning af støv hindres', bind: `${b}:an:a`, value: a.a })}
    ${areaInput({ label: '9b. Luftudskiftning i afskærmede områder', bind: `${b}:an:b`, value: a.b })}
    ${areaInput({ label: '9c. Personlige værnemidler', bind: `${b}:an:c`, value: a.c })}
    ${areaInput({ label: '9d. Rengøring, før andre aktiviteter genoptages', bind: `${b}:an:d`, value: a.d })}
    ${areaInput({ label: '9e. Faciliteter til dekontaminering', bind: `${b}:an:e`, value: a.e })}
    ${areaInput({ label: '9f. Emballering og håndtering af affald', bind: `${b}:an:f`, value: a.f })}
    <div class="grid-2">
      ${textInput({ label: 'Anmeldt via Virk, dato', bind: `${b}:an:virkDato`, value: a.virkDato, type: 'date' })}
      ${textInput({ label: 'Kvittering', bind: `${b}:an:kvittering`, value: a.kvittering, placeholder: 'Nummer eller hvor kvitteringen ligger' })}
      ${textInput({ label: 'Ny anmeldelse nødvendig?', bind: `${b}:an:ny`, value: a.ny })}
      ${textInput({ label: 'Navn', bind: `${b}:an:navn`, value: a.navn })}
      ${textInput({ label: 'Dato', bind: `${b}:an:dato`, value: a.dato, type: 'date' })}
    </div>
    <p class="note">Ny anmeldelse ved ændringer (BEK 1328 § 11, stk. 3). Anmeldelsen skal være tilgængelig for de ansatte på pladsen.</p>`;
}

function affald(sag, b, state) {
  const standard = [state.kls.affaldNavn, state.kls.emballage].map((del) => String(del || '').trim()).filter(Boolean).reduce((tekst, del) => {
    if (!tekst) return del;
    return /[.!?]$/.test(tekst) ? `${tekst} ${del}` : `${tekst}. ${del}`;
  }, '');
  return `<h2>Affaldsanmeldelse til kommunen</h2>
    <p class="note">Arbejdet starter først, når bygherrens kvittering for affaldsanmeldelse foreligger. Ved mere end 1 ton skal kommunal tilladelse også foreligge. Affald befugtes efter behov, emballeres i lukkede, mærkede asbestsække eller big bags, opbevares aflåst og bortskaffes efter kommunens anvisning.</p>
    ${standard ? `<p class="note">${esc(standard)}</p>` : ''}
    ${radioGroup({
      label: 'Affald anmeldt til kommunen af bygherren',
      bind: `${b}:aff:anmeldt`,
      value: sag.aff.anmeldt,
      options: [{ value: 'ja', label: 'Ja' }, { value: 'nej', label: 'Nej' }],
    })}
    ${textInput({ label: 'Kvittering', bind: `${b}:aff:kvittering`, value: sag.aff.kvittering, placeholder: 'Hvor kvitteringen ligger' })}
    ${areaInput({ label: 'Tilladelse eller kommunens svar', bind: `${b}:aff:tilladelse`, value: sag.aff.tilladelse })}
    ${radioGroup({
      label: 'Asbestaffald bortskaffes af',
      bind: `${b}:aff:bortskaffes`,
      value: sag.aff.bortskaffes,
      options: [{ value: 'zenko', label: 'Zenko' }, { value: 'bygherre', label: 'Bygherre' }],
    })}
    ${areaInput({ label: 'Transportør og modtager på denne sag', bind: `${b}:aff:modtager`, value: sag.aff.modtager })}
    ${areaInput({ label: 'Noter om emballage og aflevering', bind: `${b}:aff:noter`, value: sag.aff.noter })}`;
}

function forundersogelse(sag, b) {
  const tal = checkCount(BILAG_05, sag.b05);
  return `<h2>Bilag 05. Forundersøgelser og projektgennemgang</h2>
    <p class="help">Fagligt ansvarlig: ${esc(COMPANY.fa)}. OK betyder undersøgt. IR betyder ikke relevant. ${tal.udfyldt} af ${tal.total} punkter er udfyldt.</p>
    ${checkList(`${b}:b05`, BILAG_05, sag.b05)}
    ${areaInput({ label: 'Supplerende bemærkninger eller skitsebeskrivelse', bind: `${b}:str:b05ekstra`, value: sag.b05ekstra })}`;
}

function arbejdsplan(sag, b) {
  const p = sag.plan;
  return `<h2>Bilag 11. Arbejdsplan</h2>
    <p class="note">Planen bygger på BEK 1328 § 13 (fra 1.1.2027: BEK 1002 § 12). Den laves før nedrivning og ligger på pladsen. Undtagelser i § 11, stk. 2 bruges ikke ved Zenkos opgavetyper.</p>
    ${areaInput({ label: 'Arbejdssted (adresse og områder)', bind: `${b}:plan:arbejdssted`, value: p.arbejdssted })}
    ${areaInput({ label: 'Arbejdets art (tag, fliser eller gulv, materialer)', bind: `${b}:plan:art`, value: p.art })}
    ${areaInput({ label: 'Arbejdets omfang (mængde og tid)', bind: `${b}:plan:omfang`, value: p.omfang })}
    ${areaInput({ label: 'Metoder og tekniske hjælpemidler. Materialer der fjernes særskilt', bind: `${b}:plan:metoder`, value: p.metoder })}
    ${areaInput({ label: 'Beskyttelse: afgrænsning, afskærmning, sluse, undertryk, luftudskiftning', bind: `${b}:plan:beskyttelse`, value: p.beskyttelse })}
    ${areaInput({ label: 'Arbejdshygiejne: dekontaminering, bad, to omklædningsrum', bind: `${b}:plan:hygiejne`, value: p.hygiejne })}
    ${areaInput({ label: 'Personlige værnemidler, tid med åndedrætsværn og pauser', bind: `${b}:plan:vaernemidler`, value: p.vaernemidler })}
    ${areaInput({ label: 'Rengøring løbende og til slut. Kvalitetskontrol før andre aktiviteter', bind: `${b}:plan:rengoring`, value: p.rengoring })}
    ${textInput({ label: 'Hvilken virksomhed udfører rengøringen', bind: `${b}:plan:hvemRengor`, value: p.hvemRengor })}
    ${areaInput({ label: 'Hvordan asbeststøv fjernes fra de beskæftigede, og hvordan andre tæt ved arbejdet beskyttes', bind: `${b}:plan:stov`, value: p.stov })}
    ${areaInput({ label: 'Affald: emballering, mærkning, opbevaring, aflevering', bind: `${b}:plan:affald`, value: p.affald })}
    ${areaInput({ label: 'Anmeldelse til Arbejdstilsynet', bind: `${b}:plan:anmeldelse`, value: p.anmeldelse })}
    ${areaInput({ label: 'Nødprocedure ved uheld eller overskridelse', bind: `${b}:plan:noed`, value: p.noed })}
    ${textInput({ label: 'Dato og godkendelse', bind: `${b}:plan:dato`, value: p.dato, type: 'date' })}
    <p class="help">Fagligt ansvarlig: ${esc(COMPANY.fa)}.</p>`;
}

function tilsyn(sag, b) {
  const rows = sag.tilsyn || [];
  const naeste = skemaForType(sag.type);
  return `<h2>Tilsynslog</h2>
    <p class="note">Ét skema pr. tilsyn. Næste skema bliver bilag ${naeste === '08A' ? '08A (tag)' : '08B (fliser og gulv)'}, ud fra sagens type. Hvert tilsyn skal have dato, hvem der førte tilsyn, hvem der arbejdede, fund og handling.</p>
    <button type="button" class="btn btn-primary noprint" data-action="add-tilsyn" data-id="${esc(sag.id)}">Nyt tilsyn</button>
    ${rows.length === 0 ? '<p class="empty">Ingen tilsyn er registreret på sagen endnu.</p>' : rows.map((row, index) => tilsynKort(sag, row, index, b)).join('')}`;
}

function tilsynKort(sag, row, index, b) {
  const items = row.skema === '08B' ? BILAG_08B : BILAG_08A;
  const titel = row.skema === '08B'
    ? 'Bilag 08B. Tilsynsskema, fliser, fliseklæb og gulvbelægning'
    : 'Bilag 08A. Tilsynsskema, tag';
  const tal = checkCount(items, row.punkter);
  const prefix = `${b}:til:${row.id}`;
  return `<article class="subcard" id="tilsyn-${esc(row.id)}">
    <header class="card-h">
      <h3>Tilsyn ${index + 1}. ${esc(titel)}</h3>
      <button type="button" class="btn btn-danger noprint" data-action="del-tilsyn" data-sag="${esc(sag.id)}" data-id="${esc(row.id)}">Fjern</button>
    </header>
    <p class="help">${tal.udfyldt} af ${tal.total} punkter udfyldt. ${tal.ej} ej OK.</p>
    <div class="grid-2">
      ${textInput({ label: 'Dato', bind: `${prefix}:str:dato`, value: row.dato, type: 'date' })}
      ${textInput({ label: 'Klokkeslæt', bind: `${prefix}:str:kl`, value: row.kl })}
      ${textInput({ label: 'Tilsyn ført af', bind: `${prefix}:str:navn`, value: row.navn })}
      ${textInput({ label: 'Rolle', bind: `${prefix}:str:rolle`, value: row.rolle })}
    </div>
    ${areaInput({ label: 'Personer på arbejdet (navn og AMU-bevis)', bind: `${prefix}:str:personer`, value: row.personer })}
    ${checkList(`${prefix}:p`, items, row.punkter)}
    ${areaInput({ label: 'Fund', bind: `${prefix}:str:fund`, value: row.fund })}
    ${areaInput({ label: 'Handling', bind: `${prefix}:str:handling`, value: row.handling })}
    ${textInput({ label: 'Instruktion modtaget (navn)', bind: `${prefix}:str:instruktion`, value: row.instruktion })}
    <div class="grid-2">
      ${textInput({ label: 'Underskrift, tilsynsførende (navn)', bind: `${prefix}:str:signatur`, value: row.signatur })}
      ${textInput({ label: 'Dato for underskrift', bind: `${prefix}:str:signDato`, value: row.signDato, type: 'date' })}
    </div>
  </article>`;
}

function slut(sag, b) {
  const tal = checkCount(BILAG_08, sag.ks.punkter);
  return `<h2>Bilag 08. Proces- og slutevaluering</h2>
    <p class="note">Slutevaluering og frigivelse udføres af den fagligt ansvarlige. Paragraffer henviser til BEK 1328. Fra 1.1.2027 gælder BEK 1002, hvor numrene fra § 8 og frem er én lavere.</p>
    <p class="help">${tal.udfyldt} af ${tal.total} punkter udfyldt. ${tal.ej} ej OK.</p>
    ${checkList(`${b}:ksp`, BILAG_08, sag.ks.punkter)}
    ${radioGroup({
      label: 'Resultat af slutevalueringen',
      bind: `${b}:ks:resultat`,
      value: sag.ks.resultat,
      options: [{ value: 'godkendt', label: 'Godkendt' }, { value: 'ikke', label: 'Ikke godkendt' }],
    })}
    <div class="grid-2">
      ${textInput({ label: 'Slutevaluering udført af', bind: `${b}:ks:navn`, value: sag.ks.navn })}
      ${textInput({ label: 'Dato', bind: `${b}:ks:dato`, value: sag.ks.dato, type: 'date' })}
    </div>
    ${areaInput({ label: 'Bemærkninger', bind: `${b}:ks:noter`, value: sag.ks.noter })}`;
}

function afvigelser(sag, b) {
  const rows = sag.afvigelser || [];
  return `<h2>Bilag 07. Afvigelser</h2>
    <p class="note">Afvigelser samles, så de kan behandles i ledelsens evaluering. Korrektion retter fejlen. Korrigerende handling skal hindre gentagelse.</p>
    <button type="button" class="btn btn-primary noprint" data-action="add-afv" data-id="${esc(sag.id)}">Ny afvigelse</button>
    ${rows.length === 0 ? '<p class="empty">Ingen afvigelser på sagen.</p>' : rows.map((row, index) => afvKort(sag, row, index, b)).join('')}`;
}

function afvKort(sag, row, index, b) {
  const p = `${b}:afv:${row.id}`;
  return `<article class="subcard">
    <header class="card-h">
      <h3>Afvigelse ${index + 1}</h3>
      <button type="button" class="btn btn-danger noprint" data-action="del-afv" data-sag="${esc(sag.id)}" data-id="${esc(row.id)}">Fjern</button>
    </header>
    <div class="grid-2">
      ${textInput({ label: 'Dato', bind: `${p}:dato`, value: row.dato, type: 'date' })}
      ${textInput({ label: 'Konstateret af', bind: `${p}:konstateret`, value: row.konstateret })}
    </div>
    ${areaInput({ label: 'Afvigelse', bind: `${p}:beskrivelse`, value: row.beskrivelse })}
    ${areaInput({ label: 'Årsag', bind: `${p}:aarsag`, value: row.aarsag })}
    ${areaInput({ label: 'Korrektion', bind: `${p}:korrektion`, value: row.korrektion })}
    ${textInput({ label: 'Dato for korrektion', bind: `${p}:korrektionDato`, value: row.korrektionDato, type: 'date' })}
    ${areaInput({ label: 'Korrigerende handling', bind: `${p}:korrigerende`, value: row.korrigerende })}
    ${textInput({ label: 'Dato, fagligt ansvarlig', bind: `${p}:korrigerendeDato`, value: row.korrigerendeDato, type: 'date' })}
    ${areaInput({ label: 'Opfølgning: er handlingen gennemført og effektiv?', bind: `${p}:opfoelgning`, value: row.opfoelgning })}
    <div class="grid-2">
      ${textInput({ label: 'Lukket af', bind: `${p}:lukket`, value: row.lukket })}
      ${textInput({ label: 'Dato for lukning', bind: `${p}:lukketDato`, value: row.lukketDato, type: 'date' })}
      ${textInput({ label: 'Behandlet i ledelsens evaluering af', bind: `${p}:ledelse`, value: row.ledelse })}
      ${textInput({ label: 'Dato for evaluering', bind: `${p}:ledelseDato`, value: row.ledelseDato, type: 'date' })}
    </div>
  </article>`;
}

function frigivelse(sag, b) {
  return `<h2>Frigivelse</h2>
    <p class="note">Den fagligt ansvarlige frigiver først arbejdsområdet og tillader nedtagning af sluse og afskærmning, når kvalitetskontrollen er godkendt. Indvendigt: to hovedrengøringer med mindst 24 timers HEPA 13-luftrenser mellem hver samt udluftning. Kontrol ved geltapeprøve eller luftmåling, grænseværdi 0,003 fiber/cm³.</p>
    <div class="grid-2">
      ${textInput({ label: 'Dato', bind: `${b}:fri:dato`, value: sag.fri.dato, type: 'date' })}
      ${textInput({ label: 'Tidspunkt', bind: `${b}:fri:tid`, value: sag.fri.tid })}
      ${textInput({ label: 'Frigivet af', bind: `${b}:fri:navn`, value: sag.fri.navn })}
    </div>
    ${radioGroup({
      label: 'Kvalitetskontrol i orden',
      bind: `${b}:fri:ok`,
      value: sag.fri.ok,
      options: [{ value: 'ja', label: 'Ja' }, { value: 'nej', label: 'Nej' }],
    })}
    ${radioGroup({
      label: 'Anden hovedrengøring udført (indvendigt)',
      bind: `${b}:fri:gentaget`,
      value: sag.fri.gentaget,
      options: [{ value: 'ja', label: 'Ja' }, { value: 'nej', label: 'Nej' }],
    })}
    ${radioGroup({
      label: 'Færdiggørelse meddelt bygherre',
      bind: `${b}:fri:bygherre`,
      value: sag.fri.bygherre,
      options: [{ value: 'ja', label: 'Ja' }, { value: 'nej', label: 'Nej' }, { value: 'ikke-kraevet', label: 'Ikke krævet' }],
    })}
    ${radioGroup({
      label: 'Meddelt kommunen',
      bind: `${b}:fri:kommune`,
      value: sag.fri.kommune,
      options: [{ value: 'ja', label: 'Ja' }, { value: 'nej', label: 'Nej' }, { value: 'ikke-kraevet', label: 'Ikke krævet' }],
    })}
    ${areaInput({ label: 'Noter', bind: `${b}:fri:noter`, value: sag.fri.noter })}`;
}

function milesten(sag) {
  return [
    { label: 'Stamdata', ok: Boolean(sag.adresse && sag.type) },
    { label: 'Anmeldelse', ok: Boolean(sag.an?.virkDato) },
    { label: 'Affald', ok: sag.aff?.anmeldt === 'ja' || sag.aff?.anmeldt === 'nej' },
    { label: 'Forundersøgelse', ok: Object.values(sag.b05 || {}).some((row) => row.status) },
    { label: 'Arbejdsplan', ok: Boolean(sag.plan?.art || sag.plan?.arbejdssted) },
    { label: 'Tilsyn', ok: (sag.tilsyn || []).length > 0 },
    { label: 'Slutevaluering', ok: Boolean(sag.ks?.resultat) },
    { label: 'Frigivelse', ok: Boolean(sag.fri?.dato) },
  ];
}

function periode(sag) {
  if (sag.fra && sag.til) return `${visDato(sag.fra)} til ${visDato(sag.til)}`;
  if (sag.fra) return `Fra ${visDato(sag.fra)}`;
  return 'Periode ikke sat';
}

function badgeKlasse(status) {
  if (status === 'frigivet' || status === 'afsluttet') return 'badge-ok';
  if (status === 'igang') return 'badge-info';
  if (status === 'forberedelse') return 'badge-draft';
  return 'badge-navy';
}
