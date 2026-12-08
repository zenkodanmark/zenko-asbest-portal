export const COMPANY = {
  navn: 'Zenko Danmark ApS',
  cvr: '42285757',
  adresse: 'Aabenraavej 161',
  postnr: '6400',
  by: 'Sønderborg',
  telefon: '+45 23232383',
  email: 'zenko.danmark@gmail.com',
  omraade: 'Hele Danmark',
  form: 'Anpartsselskab (ApS)',
  aut: 'Tildeles af Sikkerhedsstyrelsen ved autorisation (søges)',
  ejer: 'Ole Christian Quitzau',
  direktor: 'Ole Christian Quitzau, medejer, direktør og produktionsansvarlig',
  klsa: 'Ole Christian Quitzau',
  fa: 'Ole Christian Quitzau',
  faStatus: 'Ikke godkendt endnu. Godkendelse ansøges hos Sikkerhedsstyrelsen efter bestået AMU 22276.',
  amu22907: '03-12-2026',
  amu22276: '08-12-2026',
  stedfortraeder: 'Federico Orlandi',
  kiNavn: 'Byggeriets Kvalitetskontrol A/S',
  kiAdresse: 'Ådalen 15, 6600 Vejen',
  kiTlf: '72 16 01 10',
  kiCvr: '25989287',
  kiWeb: 'https://www.byggekvalitet.dk',
  version: '0.3',
  dato: '8.12.2026',
  status: 'Udkast. Ikke godkendt af ledelsen eller kontrolinstansen',
};

export const MAANEDER = [
  'januar', 'februar', 'marts', 'april', 'maj', 'juni',
  'juli', 'august', 'september', 'oktober', 'november', 'december',
];

export const TYPE_LABEL = {
  tag: 'Tag: eternit bølgeplader og eternitskifer',
  fliser: 'Fliser og fliseklæb',
  gulv: 'Gulvbelægning (vinyl, lim, undergulv, afretningslag)',
  'fliser-gulv': 'Fliser, fliseklæb og gulvbelægning',
};

export const TYPE_KORT = {
  tag: 'Tag, eternit',
  fliser: 'Fliser og fliseklæb',
  gulv: 'Gulvbelægning',
  'fliser-gulv': 'Fliser og gulv',
};

export const STATUS_LABEL = {
  oprettet: 'Oprettet',
  forberedelse: 'Forberedelse',
  igang: 'I gang',
  afsluttet: 'Afsluttet',
  frigivet: 'Frigivet',
};

export const TYPER = Object.keys(TYPE_LABEL);
export const STATUSER = Object.keys(STATUS_LABEL);

export const NIVEAU_KOLONNER = [
  ['indv', 'Indvendig støvende (fliser, gulv)'],
  ['indvMindre', 'Indvendig mindre støvende'],
  ['udv', 'Udvendig støvende (tag, skifer)'],
  ['udvMindre', 'Udvendig mindre støvende (hele bølgeplader)'],
  ['kls', 'KLS proces- og slutevaluering'],
];

export const GULE = [
  { nr: 1, sektion: 'Virksomhed', label: 'Hjemmeside', spoergsmaal: 'Har Zenko en hjemmeside, der skal stå i KLS?' },
  { nr: 2, sektion: 'Virksomhed', label: 'Typiske kunder', spoergsmaal: 'Hvem er jeres typiske kunder (private bygherrer, boligforeninger, hovedentreprenører, kommuner)?' },
  { nr: 3, sektion: 'Organisation', label: 'Arbejdsleder eller formand', spoergsmaal: 'Har Zenko en arbejdsleder eller formand, der skal have delegeret beføjelser til tilsyn på pladsen? Hvis ja: navn og hvilke opgaver.' },
  { nr: 4, sektion: 'Organisation', label: 'Medarbejdere og uddannelse', spoergsmaal: 'Hvilke medarbejdere skal kunne udføre asbestarbejde (navn, fag, fx tømrer eller arbejdsmand), og hvilke AMU-beviser (22907/22906) og datoer har de?' },
  { nr: 5, sektion: 'Organisation', label: 'Administration', spoergsmaal: 'Er der en administrativ medarbejder eller bogholder, der skal stå i organisationsplanen? Hvis ja: navn.' },
  { nr: 6, sektion: 'Organisation', label: 'Federico Orlandi, AMU 22907', spoergsmaal: 'Hvilken dato står på Federico Orlandis bevis for AMU 22907, og bestod han prøven? Kopi af beviset lægges i KLS.' },
  { nr: 7, sektion: 'Opbevaring', label: 'Opbevaring af dokumenter', spoergsmaal: 'Hvor gemmer Zenko KLS og sagsdokumentation (fx OneDrive, Google Drive, Dalux, fysisk mappe)?' },
  { nr: 8, sektion: 'Opbevaring', label: 'Backup', spoergsmaal: 'Hvordan tages der backup af de digitale dokumenter?' },
  { nr: 9, sektion: 'Opbevaring', label: 'Dato for ibrugtagning af KLS', spoergsmaal: 'Fra hvilken dato er KLS taget i brug, og er der dele, som endnu ikke er i brug?' },
  { nr: 10, sektion: 'Helbred', label: 'Helbredsundersøgelse', spoergsmaal: 'Hvor tilbyder Zenko helbredsundersøgelse til medarbejdere før asbestarbejde (navn på læge eller arbejdsmedicinsk klinik)?' },
  { nr: 11, sektion: 'Udstyr', label: 'H-støvsuger', spoergsmaal: 'Hvilket fabrikat, model og serienummer har jeres H-støvsuger, og hvornår er filteret sidst skiftet eller den sidst efterset?' },
  { nr: 12, sektion: 'Udstyr', label: 'Luftrenser', spoergsmaal: 'Luftrenser (miljøboks med HEPA-filter): ejer Zenko en, eller lejer I? Hvis leje: fra hvem?' },
  { nr: 13, sektion: 'Udstyr', label: 'Sluse og miljøvogn', spoergsmaal: 'Sluse (3-kammersluse) og miljøvogn med bad og to omklædningsrum: ejer I, bygger I selv, eller lejer I? Fra hvem?' },
  { nr: 14, sektion: 'Udstyr', label: 'Åndedrætsværn', spoergsmaal: 'Hvilke typer åndedrætsværn bruger I (fx turbomaske med P3-filter, luftforsynet), og hvem leverer filtre og service?' },
  { nr: 15, sektion: 'Udstyr', label: 'Dragter, handsker og fodtøj', spoergsmaal: 'Hvilke engangsdragter (type 5/6), handsker og fodtøj bruger I, og hvor køber I dem?' },
  { nr: 16, sektion: 'Udstyr', label: 'Stillads, lift og faldsikring', spoergsmaal: 'Ved tagarbejde: bruger I eget stillads/lift, eller lejer I? Hvem leverer?' },
  { nr: 17, sektion: 'Udstyr', label: 'Serviceintervaller', spoergsmaal: 'Hvilke serviceintervaller vil I bruge for H-støvsuger, luftrenser og åndedrætsværn (fx efter leverandørens anvisning)?' },
  { nr: 18, sektion: 'Ledelse', label: 'Måned for ledelsesevaluering', spoergsmaal: 'I hvilken måned vil du holde den årlige ledelsesevaluering af KLS?' },
  { nr: 19, sektion: 'Kontrolinstans', label: 'Kontaktperson hos kontrolinstansen', spoergsmaal: 'Hvem er din kontaktperson hos Byggeriets Kvalitetskontrol A/S (navn, mail eller telefon)?' },
  { nr: 20, sektion: 'Kontrolinstans', label: 'Aftale med kontrolinstansen', spoergsmaal: 'Hvornår blev aftalen med kontrolinstansen indgået, og er der aftalt dato for forhåndsgodkendelse?' },
  { nr: 21, sektion: 'Underleverandører', label: 'Underleverandører og indlejet personale', spoergsmaal: 'Bruger Zenko underleverandører eller lejer I folk ind fra andre firmaer til asbestopgaver? Hvis ja: hvem?' },
  { nr: 22, sektion: 'Prøver', label: 'Prøvetager', spoergsmaal: 'Udtager Zenko selv materialeprøver og geltapeprøver, eller gør bygherrens rådgiver/et eksternt firma det? Hvem hos jer?' },
  { nr: 23, sektion: 'Prøver', label: 'Akkrediteret laboratorium', spoergsmaal: 'Hvilket akkrediteret laboratorium bruger Zenko til materialeprøver og geltapeprøver?' },
  { nr: 24, sektion: 'Affald', label: 'Affaldstransportør og modtager', spoergsmaal: 'Hvem kører og modtager jeres asbestaffald (navn på transportør og modtageanlæg), eller anviser kommunen det fra sag til sag?' },
  { nr: 25, sektion: 'Affald', label: 'Affaldsemballage', spoergsmaal: 'Hvilken emballage bruger I til asbestaffald (fx sække, big bags til tagplader, aflåst container), og hvem leverer den?' },
  { nr: 26, sektion: 'Tilsyn', label: 'Tilsynsfrekvens', spoergsmaal: 'Hvor ofte vil du som minimum føre tilsyn på en asbestsag (fx ved opstart, dagligt på indendørs sager, mindst x gange om ugen på tagsager)?' },
  { nr: 27, sektion: 'Organisation', label: 'Kompetenceniveau 1 til 4', spoergsmaal: 'Hvilket kompetenceniveau (1 til 4) vurderer du hver medarbejder til for tag (udvendig) og fliser/gulv (indvendig)?' },
  { nr: 28, sektion: 'Udstyr', label: 'Vaskeri', spoergsmaal: 'Bruger I genbrugsarbejdstøj, der skal vaskes? Hvis ja: hvilket vaskeri?' },
];

export const SEKTIONER = [
  { id: 'sec-virksomhed', titel: 'Virksomhed', nrs: [1, 2] },
  { id: 'sec-organisation', titel: 'Organisation og medarbejdere', nrs: [3, 5, 4, 6, 27] },
  { id: 'sec-opbevaring', titel: 'Opbevaring og ibrugtagning', nrs: [7, 8, 9] },
  { id: 'sec-helbred', titel: 'Helbredsundersøgelse', nrs: [10] },
  { id: 'sec-udstyr', titel: 'Udstyr og værnemidler', nrs: [11, 12, 13, 14, 15, 16, 17, 28] },
  { id: 'sec-ledelse', titel: 'Ledelsens evaluering', nrs: [18] },
  { id: 'sec-kontrol', titel: 'Kontrolinstans', nrs: [19, 20] },
  { id: 'sec-underlev', titel: 'Underleverandører', nrs: [21] },
  { id: 'sec-prover', titel: 'Prøver og laboratorium', nrs: [22, 23] },
  { id: 'sec-affald', titel: 'Affald', nrs: [24, 25] },
  { id: 'sec-tilsyn', titel: 'Tilsyn', nrs: [26] },
];

export const DOKUMENTER = [
  { id: 'kls', nr: 'KLS', titel: 'Kvalitetshåndbog. KLS for asbestarbejde', kategori: 'Kvalitetshåndbog', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '5 år', grundlag: 'BEK 725 § 3, stk. 3', fil: true },
  { id: 'b01', nr: 'Bilag 01', titel: 'Aftaleseddel', kategori: 'Sagsbilag', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '10 år', grundlag: 'Minimum 5 år. 10 år er kursets valg' },
  { id: 'b02', nr: 'Bilag 02', titel: 'Regelgrundlag, asbestområdet', kategori: 'Styring', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: 'Med KLS, 5 år', grundlag: 'Lovstof: Zenkos valg, uden tidsgrænse' },
  { id: 'b03', nr: 'Bilag 03', titel: 'Kompetenceskema, medarbejdere', kategori: 'Styring', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '5 år', grundlag: 'Uddannelsesbeviser, BEK 725 bilag 1, IV.1' },
  { id: 'b04', nr: 'Bilag 04', titel: 'Hygiejneforanstaltninger og værnemidler', kategori: 'Styring', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '5 år', grundlag: 'Eftersyn og servicerapporter. Kursets valg' },
  { id: 'b05', nr: 'Bilag 05', titel: 'Forundersøgelser og projektgennemgang', kategori: 'Sagsbilag', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '10 år', grundlag: 'Minimum 5 år. 10 år er kursets valg' },
  { id: 'b06', nr: 'Bilag 06', titel: 'Ledelsens evaluering', kategori: 'Styring', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '5 år', grundlag: 'BEK 725 bilag 1, IV.4' },
  { id: 'b07', nr: 'Bilag 07', titel: 'Afvigelsesrapport', kategori: 'Styring', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '10 år', grundlag: 'Minimum 5 år' },
  { id: 'b08', nr: 'Bilag 08', titel: 'Proces- og slutevaluering, asbestarbejde', kategori: 'Sagsbilag', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '10 år', grundlag: 'Minimum 5 år. 10 år er kursets valg' },
  { id: 'b08a', nr: 'Bilag 08A', titel: 'Tilsynsskema, tag (eternit bølgeplader og eternitskifer)', kategori: 'Sagsbilag', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '10 år', grundlag: 'Zenkos tillæg. Samme tid som bilag 08' },
  { id: 'b08b', nr: 'Bilag 08B', titel: 'Tilsynsskema, fliser, fliseklæb og gulvbelægning', kategori: 'Sagsbilag', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '10 år', grundlag: 'Zenkos tillæg. Samme tid som bilag 08' },
  { id: 'b09', nr: 'Bilag 09', titel: 'Lejeaftale, indlejet arbejdskraft', kategori: 'Styring', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '5 år', grundlag: 'BEK 725 bilag 1, IV.5.c' },
  { id: 'b10', nr: 'Bilag 10', titel: 'Anmeldelse af asbestarbejde til AT (intern kopi)', kategori: 'Sagsbilag', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '10 år', grundlag: 'Minimum 5 år. 10 år er kursets valg' },
  { id: 'b11', nr: 'Bilag 11', titel: 'Arbejdsplan for asbestarbejdet og rengøringen', kategori: 'Sagsbilag', version: '0.3', dato: '8.12.2026', status: 'Udkast', opbevaring: '10 år', grundlag: 'Minimum 5 år. 10 år er kursets valg' },
];

const DOC_IDS = new Set(DOKUMENTER.map((d) => d.id));

function tomNiveauer() {
  return { indv: '', indvMindre: '', udv: '', udvMindre: '', kls: '' };
}

function defaultMedarbejdere() {
  return [
    {
      id: 'ole',
      fast: true,
      navn: 'Ole Christian Quitzau',
      stilling: 'Medejer, direktør og produktionsansvarlig. Fagligt ansvarlig.',
      bevis: 'AMU 22907 (bevis 03-12-2026). AMU 22276 (prøve 08-12-2026).',
      niveauer: tomNiveauer(),
    },
    {
      id: 'federico',
      fast: true,
      navn: 'Federico Orlandi',
      stilling: 'Stedfortræder',
      bevis: 'AMU 22907',
      niveauer: tomNiveauer(),
    },
  ];
}

function defaultKls() {
  return {
    hjemmeside: '',
    typiskeKunder: '',
    arbejdsleder: '',
    arbejdslederNavn: '',
    arbejdslederOpgaver: '',
    admin: '',
    adminNavn: '',
    medarbejdereKomplet: '',
    federicoDato: '',
    federicoBestaaet: '',
    opbevaring: '',
    backup: '',
    klsStart: '',
    klsDele: '',
    klsDeleTekst: '',
    helbred: '',
    hFabrikat: '',
    hModel: '',
    hSerie: '',
    hEftersyn: '',
    luftStatus: '',
    luftTekst: '',
    sluseStatus: '',
    sluseTekst: '',
    aandedraet: '',
    dragter: '',
    stillads: '',
    service: '',
    evalMaaned: '',
    kiKontakt: '',
    kiAftale: '',
    kiForhaand: '',
    kiForhaandIkke: false,
    underlev: '',
    underlevHvem: '',
    proevetager: '',
    laboratorium: '',
    affaldNavn: '',
    emballage: '',
    tilsyn: '',
    vaskeri: '',
    vaskeriNavn: '',
    medarbejdere: defaultMedarbejdere(),
  };
}

export function defaultState() {
  return {
    schema: 1,
    kls: defaultKls(),
    sager: [],
    dokumentLinks: {},
    meta: {},
  };
}

function t(v) {
  return String(v ?? '').trim();
}

function normalizeMed(raw, fallback) {
  const base = fallback || {
    id: typeof raw?.id === 'string' && raw.id ? raw.id : crypto.randomUUID(),
    fast: false,
    navn: '',
    stilling: '',
    bevis: '',
    niveauer: tomNiveauer(),
  };
  const n = raw?.niveauer || {};
  return {
    id: typeof raw?.id === 'string' && raw.id ? raw.id : base.id,
    fast: base.fast === true || raw?.fast === true && (base.id === 'ole' || base.id === 'federico'),
    navn: typeof raw?.navn === 'string' ? raw.navn : base.navn,
    stilling: typeof raw?.stilling === 'string' ? raw.stilling : base.stilling,
    bevis: typeof raw?.bevis === 'string' ? raw.bevis : base.bevis,
    niveauer: {
      indv: nivaa(n.indv),
      indvMindre: nivaa(n.indvMindre),
      udv: nivaa(n.udv),
      udvMindre: nivaa(n.udvMindre),
      kls: nivaa(n.kls),
    },
  };
}

function nivaa(v) {
  return ['1', '2', '3', '4'].includes(String(v)) ? String(v) : '';
}

export function tomTilsyn(skema) {
  return {
    id: crypto.randomUUID(),
    skema: skema === '08B' ? '08B' : '08A',
    dato: '',
    kl: '',
    navn: '',
    rolle: '',
    personer: '',
    fund: '',
    handling: '',
    instruktion: '',
    signatur: '',
    signDato: '',
    punkter: {},
  };
}

export function tomAfvigelse() {
  return {
    id: crypto.randomUUID(),
    dato: '',
    konstateret: '',
    beskrivelse: '',
    aarsag: '',
    korrektion: '',
    korrektionDato: '',
    korrigerende: '',
    korrigerendeDato: '',
    opfoelgning: '',
    lukket: '',
    lukketDato: '',
    ledelse: '',
    ledelseDato: '',
  };
}

export function tomSag() {
  return {
    id: crypto.randomUUID(),
    sagsnr: '',
    adresse: '',
    postnr: '',
    by: '',
    omraader: '',
    type: 'tag',
    materialer: '',
    maengde: '',
    bygherre: '',
    entreprise: '',
    aftaleDato: '',
    fra: '',
    til: '',
    status: 'oprettet',
    beskrivelse: '',
    forundersogelseVedlagt: false,
    grundlag: { ab18: false, abForbruger: false, andet: false },
    betaling: '',
    pris: '',
    moms: '',
    iAlt: '',
    betalingsbetingelse: '',
    sikkerhed: '',
    b05ekstra: '',
    an: {
      kontakt: '', telefon: '', omraader: '', start: '', slut: '', antal: '',
      personer: '', asbesttype: '', art: '',
      a: '', b: '', c: '', d: '', e: '', f: '',
      virkDato: '', kvittering: '', ny: '', navn: '', dato: '',
    },
    aff: {
      anmeldt: '', kvittering: '', tilladelse: '', bortskaffes: '', modtager: '', noter: '',
    },
    b05: {},
    plan: {
      arbejdssted: '', art: '', omfang: '', metoder: '', beskyttelse: '',
      hygiejne: '', vaernemidler: '', rengoring: '', hvemRengor: '',
      stov: '', affald: '', anmeldelse: '', noed: '', dato: '',
    },
    tilsyn: [],
    ks: { resultat: '', navn: 'Ole Christian Quitzau', dato: '', noter: '', punkter: {} },
    afvigelser: [],
    fri: {
      dato: '', tid: '', ok: '', gentaget: '', navn: 'Ole Christian Quitzau',
      bygherre: '', kommune: '', noter: '',
    },
    oprettet: new Date().toISOString(),
  };
}

const SAG_STR = ['sagsnr', 'adresse', 'postnr', 'by', 'omraader', 'materialer', 'maengde', 'bygherre', 'entreprise', 'aftaleDato', 'fra', 'til', 'beskrivelse', 'betaling', 'pris', 'moms', 'iAlt', 'betalingsbetingelse', 'sikkerhed', 'b05ekstra'];
const AN_KEYS = ['kontakt', 'telefon', 'omraader', 'start', 'slut', 'antal', 'personer', 'asbesttype', 'art', 'a', 'b', 'c', 'd', 'e', 'f', 'virkDato', 'kvittering', 'ny', 'navn', 'dato'];
const AFF_KEYS = ['anmeldt', 'kvittering', 'tilladelse', 'bortskaffes', 'modtager', 'noter'];
const PLAN_KEYS = ['arbejdssted', 'art', 'omfang', 'metoder', 'beskyttelse', 'hygiejne', 'vaernemidler', 'rengoring', 'hvemRengor', 'stov', 'affald', 'anmeldelse', 'noed', 'dato'];
const KS_KEYS = ['resultat', 'navn', 'dato', 'noter'];
const FRI_KEYS = ['dato', 'tid', 'ok', 'gentaget', 'navn', 'bygherre', 'kommune', 'noter'];
const TIL_STR = ['dato', 'kl', 'navn', 'rolle', 'personer', 'fund', 'handling', 'instruktion', 'signatur', 'signDato'];
const AFV_STR = ['dato', 'konstateret', 'beskrivelse', 'aarsag', 'korrektion', 'korrektionDato', 'korrigerende', 'korrigerendeDato', 'opfoelgning', 'lukket', 'lukketDato', 'ledelse', 'ledelseDato'];

function copyStr(target, source, keys) {
  if (!source || typeof source !== 'object') return;
  for (const key of keys) {
    if (typeof source[key] === 'string') target[key] = source[key];
  }
}

function copyChecks(source) {
  const out = {};
  if (!source || typeof source !== 'object') return out;
  for (const [key, row] of Object.entries(source)) {
    if (!/^[a-z0-9-]+$/.test(key) || !row || typeof row !== 'object') continue;
    const status = ['ok', 'ej', 'ir'].includes(row.status) ? row.status : '';
    const note = typeof row.note === 'string' ? row.note : '';
    if (status || note) out[key] = { status, note };
  }
  return out;
}

export function normalizeSag(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const sag = tomSag();
  if (typeof raw.id === 'string' && raw.id) sag.id = raw.id;
  for (const key of SAG_STR) {
    if (typeof raw[key] === 'string') sag[key] = raw[key];
  }
  if (TYPER.includes(raw.type)) sag.type = raw.type;
  if (STATUSER.includes(raw.status)) sag.status = raw.status;
  sag.forundersogelseVedlagt = raw.forundersogelseVedlagt === true;
  sag.grundlag = {
    ab18: raw.grundlag?.ab18 === true,
    abForbruger: raw.grundlag?.abForbruger === true,
    andet: raw.grundlag?.andet === true,
  };
  copyStr(sag.an, raw.an, AN_KEYS);
  copyStr(sag.aff, raw.aff, AFF_KEYS);
  if (!['', 'ja', 'nej'].includes(sag.aff.anmeldt)) sag.aff.anmeldt = '';
  if (!['', 'zenko', 'bygherre'].includes(sag.aff.bortskaffes)) sag.aff.bortskaffes = '';
  copyStr(sag.plan, raw.plan, PLAN_KEYS);
  sag.b05 = copyChecks(raw.b05);
  copyStr(sag.ks, raw.ks, KS_KEYS);
  if (!['', 'godkendt', 'ikke'].includes(sag.ks.resultat)) sag.ks.resultat = '';
  sag.ks.punkter = copyChecks(raw.ks?.punkter);
  copyStr(sag.fri, raw.fri, FRI_KEYS);
  if (!['', 'ja', 'nej'].includes(sag.fri.ok)) sag.fri.ok = '';
  if (!['', 'ja', 'nej'].includes(sag.fri.gentaget)) sag.fri.gentaget = '';
  if (!['', 'ja', 'nej', 'ikke-kraevet'].includes(sag.fri.bygherre)) sag.fri.bygherre = '';
  if (!['', 'ja', 'nej', 'ikke-kraevet'].includes(sag.fri.kommune)) sag.fri.kommune = '';
  sag.tilsyn = Array.isArray(raw.tilsyn) ? raw.tilsyn.filter((row) => row && typeof row === 'object').map((row) => {
    const item = tomTilsyn(row.skema === '08B' ? '08B' : '08A');
    if (typeof row.id === 'string' && row.id) item.id = row.id;
    item.skema = row.skema === '08B' ? '08B' : '08A';
    copyStr(item, row, TIL_STR);
    item.punkter = copyChecks(row.punkter);
    return item;
  }) : [];
  sag.afvigelser = Array.isArray(raw.afvigelser) ? raw.afvigelser.filter((row) => row && typeof row === 'object').map((row) => {
    const item = tomAfvigelse();
    if (typeof row.id === 'string' && row.id) item.id = row.id;
    copyStr(item, row, AFV_STR);
    return item;
  }) : [];
  if (typeof raw.oprettet === 'string') sag.oprettet = raw.oprettet;
  return sag;
}

export function normalize(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  const kls = defaultKls();
  const rawKls = raw.kls && typeof raw.kls === 'object' ? raw.kls : {};
  for (const key of Object.keys(kls)) {
    if (key === 'medarbejdere') continue;
    if (key === 'kiForhaandIkke') {
      kls.kiForhaandIkke = rawKls.kiForhaandIkke === true;
      continue;
    }
    if (typeof rawKls[key] === 'string') kls[key] = rawKls[key];
  }
  const incoming = Array.isArray(rawKls.medarbejdere) ? rawKls.medarbejdere : [];
  const oleRaw = incoming.find((m) => m?.id === 'ole');
  const fedRaw = incoming.find((m) => m?.id === 'federico');
  const extras = incoming.filter((m) => m && m.id !== 'ole' && m.id !== 'federico').map((m) => normalizeMed(m));
  kls.medarbejdere = [
    normalizeMed(oleRaw, base.kls.medarbejdere[0]),
    normalizeMed(fedRaw, base.kls.medarbejdere[1]),
    ...extras,
  ];
  kls.medarbejdere[0].fast = true;
  kls.medarbejdere[1].fast = true;
  const sager = Array.isArray(raw.sager) ? raw.sager.map(normalizeSag).filter(Boolean) : [];
  const dokumentLinks = {};
  if (raw.dokumentLinks && typeof raw.dokumentLinks === 'object') {
    for (const [key, value] of Object.entries(raw.dokumentLinks)) {
      if (DOC_IDS.has(key) && typeof value === 'string') dokumentLinks[key] = value;
    }
  }
  return {
    schema: 1,
    kls,
    sager,
    dokumentLinks,
    meta: raw.meta && typeof raw.meta === 'object' ? { ...raw.meta } : {},
  };
}

function bevisOk(m, kls) {
  if (m.id === 'federico') return t(kls.federicoDato) !== '';
  return t(m.bevis) !== '';
}

export function isFilled(nr, state) {
  const k = state.kls;
  const med = k.medarbejdere || [];
  switch (nr) {
    case 1: return t(k.hjemmeside) !== '';
    case 2: return t(k.typiskeKunder) !== '';
    case 3:
      return k.arbejdsleder === 'ingen'
        || (k.arbejdsleder === 'ja' && t(k.arbejdslederNavn) !== '' && t(k.arbejdslederOpgaver) !== '');
    case 4:
      return k.medarbejdereKomplet === 'ja'
        && med.length > 0
        && med.every((m) => t(m.navn) && t(m.stilling) && bevisOk(m, k));
    case 5: return k.admin === 'ingen' || (k.admin === 'ja' && t(k.adminNavn) !== '');
    case 6: return t(k.federicoDato) !== '' && (k.federicoBestaaet === 'ja' || k.federicoBestaaet === 'nej');
    case 7: return t(k.opbevaring) !== '';
    case 8: return t(k.backup) !== '';
    case 9:
      return t(k.klsStart) !== '' && (k.klsDele === 'alle' || (k.klsDele === 'delvist' && t(k.klsDeleTekst) !== ''));
    case 10: return t(k.helbred) !== '';
    case 11: return t(k.hFabrikat) !== '' && t(k.hModel) !== '' && t(k.hSerie) !== '' && t(k.hEftersyn) !== '';
    case 12: return (k.luftStatus === 'ejes' || k.luftStatus === 'lejes') && t(k.luftTekst) !== '';
    case 13: return (k.sluseStatus === 'ejes' || k.sluseStatus === 'bygger' || k.sluseStatus === 'lejes') && t(k.sluseTekst) !== '';
    case 14: return t(k.aandedraet) !== '';
    case 15: return t(k.dragter) !== '';
    case 16: return t(k.stillads) !== '';
    case 17: return t(k.service) !== '';
    case 18: return MAANEDER[Number(k.evalMaaned) - 1] !== undefined && t(k.evalMaaned) !== '';
    case 19: return t(k.kiKontakt) !== '';
    case 20: return t(k.kiAftale) !== '' && (t(k.kiForhaand) !== '' || k.kiForhaandIkke === true);
    case 21: return k.underlev === 'nej' || (k.underlev === 'ja' && t(k.underlevHvem) !== '');
    case 22: return t(k.proevetager) !== '';
    case 23: return t(k.laboratorium) !== '';
    case 24: return t(k.affaldNavn) !== '';
    case 25: return t(k.emballage) !== '';
    case 26: return t(k.tilsyn) !== '';
    case 27:
      return med.length > 0 && med.every((m) => NIVEAU_KOLONNER.every(([col]) => ['1', '2', '3', '4'].includes(m.niveauer?.[col] || '')));
    case 28: return k.vaskeri === 'nej' || (k.vaskeri === 'ja' && t(k.vaskeriNavn) !== '');
    default: return false;
  }
}

export function fieldStats(state) {
  const felter = GULE.map((felt) => ({ ...felt, udfyldt: isFilled(felt.nr, state) }));
  const udfyldt = felter.filter((felt) => felt.udfyldt).length;
  return { felter, udfyldt, aabne: felter.length - udfyldt, iAlt: felter.length };
}

export function visDato(iso) {
  if (!iso) return '';
  const [y, m, d] = String(iso).split('-');
  if (!y || !m || !d || y.length < 4) return String(iso);
  return `${Number(d)}.${Number(m)}.${y}`;
}

export function visTid(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('da-DK', {
    day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

export function naesteEvaluering(maaned, today = new Date()) {
  const m = Number(maaned);
  if (!MAANEDER[m - 1]) return null;
  const current = today.getMonth() + 1;
  const year = m < current ? today.getFullYear() + 1 : today.getFullYear();
  return { maaned: MAANEDER[m - 1], aar: year };
}

export function sagsnrForslag(sager) {
  let max = 0;
  for (const sag of sager) {
    const match = /^S-(\d+)$/.exec(sag.sagsnr || '');
    if (match) max = Math.max(max, Number(match[1]));
  }
  return `S-${String(max + 1).padStart(3, '0')}`;
}

export function svarTekst(nr, state) {
  const k = state.kls;
  const med = k.medarbejdere || [];
  switch (nr) {
    case 1: return t(k.hjemmeside);
    case 2: return t(k.typiskeKunder);
    case 3:
      if (k.arbejdsleder === 'ingen') return 'Ingen arbejdsleder eller formand';
      if (k.arbejdsleder === 'ja') return `Ja. ${t(k.arbejdslederNavn)}. ${t(k.arbejdslederOpgaver)}`.trim();
      return '';
    case 4: {
      const liste = med.map((m) => {
        const bevis = m.id === 'federico'
          ? `AMU 22907${k.federicoDato ? `, bevis ${visDato(k.federicoDato)}` : ''}`
          : t(m.bevis);
        return [t(m.navn), t(m.stilling), bevis].filter(Boolean).join(', ');
      }).filter(Boolean);
      const status = k.medarbejdereKomplet === 'ja' ? 'Listen er komplet. ' : k.medarbejdereKomplet === 'nej' ? 'Listen er ikke komplet. ' : '';
      return `${status}${liste.join(' | ')}`.trim();
    }
    case 5:
      if (k.admin === 'ingen') return 'Ingen administrativ medarbejder i organisationsplanen';
      if (k.admin === 'ja') return t(k.adminNavn);
      return '';
    case 6: {
      const dato = visDato(k.federicoDato);
      const prov = k.federicoBestaaet === 'ja' ? 'Prøven er bestået' : k.federicoBestaaet === 'nej' ? 'Prøven er ikke bestået' : '';
      return [dato && `Bevisdato ${dato}`, prov].filter(Boolean).join('. ');
    }
    case 7: return t(k.opbevaring);
    case 8: return t(k.backup);
    case 9: {
      const dato = visDato(k.klsStart);
      if (k.klsDele === 'alle') return [dato && `I brug fra ${dato}`, 'Alle dele er i brug'].filter(Boolean).join('. ');
      if (k.klsDele === 'delvist') return [dato && `I brug fra ${dato}`, `Ikke i brug endnu: ${t(k.klsDeleTekst)}`].filter(Boolean).join('. ');
      return dato ? `I brug fra ${dato}` : '';
    }
    case 10: return t(k.helbred);
    case 11: return [t(k.hFabrikat), t(k.hModel), t(k.hSerie) && `nr. ${t(k.hSerie)}`, t(k.hEftersyn)].filter(Boolean).join(', ');
    case 12: return [labelEje(k.luftStatus), t(k.luftTekst)].filter(Boolean).join('. ');
    case 13: return [labelSluse(k.sluseStatus), t(k.sluseTekst)].filter(Boolean).join('. ');
    case 14: return t(k.aandedraet);
    case 15: return t(k.dragter);
    case 16: return t(k.stillads);
    case 17: return t(k.service);
    case 18: return MAANEDER[Number(k.evalMaaned) - 1] || '';
    case 19: return t(k.kiKontakt);
    case 20: {
      const aftale = visDato(k.kiAftale);
      const forhaand = k.kiForhaandIkke ? 'Dato for forhåndsgodkendelse er ikke aftalt' : visDato(k.kiForhaand) && `Forhåndsgodkendelse ${visDato(k.kiForhaand)}`;
      return [aftale && `Aftale ${aftale}`, forhaand].filter(Boolean).join('. ');
    }
    case 21:
      if (k.underlev === 'nej') return 'Nej';
      if (k.underlev === 'ja') return `Ja. ${t(k.underlevHvem)}`.trim();
      return '';
    case 22: return t(k.proevetager);
    case 23: return t(k.laboratorium);
    case 24: return t(k.affaldNavn);
    case 25: return t(k.emballage);
    case 26: return t(k.tilsyn);
    case 27:
      return med.map((m) => {
        const n = m.niveauer || {};
        const dele = NIVEAU_KOLONNER.map(([col, label]) => `${label} ${n[col] || 'tom'}`);
        return `${t(m.navn) || 'Uden navn'}: ${dele.join(', ')}`;
      }).join(' | ');
    case 28:
      if (k.vaskeri === 'nej') return 'Nej, genbrugsarbejdstøj bruges ikke';
      if (k.vaskeri === 'ja') return `Ja. ${t(k.vaskeriNavn)}`.trim();
      return '';
    default: return '';
  }
}

function labelEje(v) {
  if (v === 'ejes') return 'Ejes';
  if (v === 'lejes') return 'Lejes';
  return '';
}

function labelSluse(v) {
  if (v === 'ejes') return 'Ejes';
  if (v === 'bygger') return 'Bygger selv';
  if (v === 'lejes') return 'Lejes';
  return '';
}

export function safeUrl(url) {
  const value = t(url);
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
  } catch {
    return '';
  }
  return '';
}

function csvEscape(value) {
  let s = String(value ?? '');
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  if (/[;"\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function klsCsv(state) {
  const stats = fieldStats(state);
  const lines = ['Nr;Felt;Sektion;Udfyldt;Svar'];
  for (const felt of stats.felter) {
    lines.push([felt.nr, felt.label, felt.sektion, felt.udfyldt ? 'ja' : 'nej', svarTekst(felt.nr, state)].map(csvEscape).join(';'));
  }
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}

export function sagerCsv(state) {
  const lines = ['Sagsnr;Adresse;Postnr;By;Type;Status;Fra;Til;Bygherre;Anmeldelse Virk;Affald anmeldt;Tilsyn;Slutevaluering;Frigivelse'];
  for (const sag of state.sager) {
    lines.push([
      sag.sagsnr,
      sag.adresse,
      sag.postnr,
      sag.by,
      TYPE_KORT[sag.type] || sag.type,
      STATUS_LABEL[sag.status] || sag.status,
      visDato(sag.fra),
      visDato(sag.til),
      sag.bygherre,
      visDato(sag.an?.virkDato),
      sag.aff?.anmeldt || '',
      String((sag.tilsyn || []).length),
      sag.ks?.resultat || '',
      visDato(sag.fri?.dato),
    ].map(csvEscape).join(';'));
  }
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}

export function exportPayload(state) {
  return {
    app: 'zenko-asbest-portal',
    schema: 1,
    virksomhed: 'Zenko Danmark ApS',
    cvr: '42285757',
    klsVersion: '0.3',
    eksporteret: new Date().toISOString(),
    kls: state.kls,
    sager: state.sager,
    dokumentLinks: state.dokumentLinks,
  };
}

export function checkCount(items, map) {
  const rows = items.map((item) => map?.[item.key]?.status || '');
  return {
    total: items.length,
    udfyldt: rows.filter(Boolean).length,
    ok: rows.filter((v) => v === 'ok').length,
    ej: rows.filter((v) => v === 'ej').length,
    ir: rows.filter((v) => v === 'ir').length,
  };
}

export function skemaForType(type) {
  return type === 'tag' ? '08A' : '08B';
}

export { DOC_IDS, SAG_STR, AN_KEYS, AFF_KEYS, PLAN_KEYS, KS_KEYS, FRI_KEYS, TIL_STR, AFV_STR };
