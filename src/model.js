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
  portal: 'https://zenkodanmark.github.io/zenko-asbest-portal/',
  aut: 'Tildeles af Sikkerhedsstyrelsen ved autorisation',
  direktor: 'Federico Orlandi',
  klsa: 'Ole Christian Quitzau',
  fa: 'Ole Christian Quitzau',
  faTimer: 'Minimum 30 timer ugentligt',
  amu22907: '07.12.2026',
  amu22276: '09.12.2026',
  oleNiveau: '4',
  stedfortraeder: 'Federico Orlandi',
  federicoAmu: '09.09.2026',
  federicoNiveau: '2',
  kiNavn: 'Byggeriets Kvalitetskontrol A/S',
  kiAdresse: 'Ådalen 15, 6600 Vejen',
  kiTlf: '72 16 01 10',
  kiCvr: '25989287',
  kiWeb: 'https://www.byggekvalitet.dk',
  kiAftale: '11.12.2026',
  version: 'KLS',
  dato: '11.12.2026',
  status: 'Gældende fra 11.12.2026',
  grundlag: 'BEK 725 med ændring ved BEK 1312, BEK 723, BEK 1328 og Byggeriets Kvalitetskontrols KLS-krav',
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
  { nr: 1, sektion: 'Virksomhed', label: 'Portal', spoergsmaal: 'Adressen på asbestportalen, som den står i KLS.' },
  { nr: 2, sektion: 'Virksomhed', label: 'Typiske kunder', spoergsmaal: 'Private og offentlige bygherrer i hele Danmark.' },
  { nr: 3, sektion: 'Organisation', label: 'Arbejdsleder eller formand', spoergsmaal: 'KLS har ingen særskilt arbejdsleder. Direktør, fagligt ansvarlig og KLS-ansvarlig står i afsnit 1.3.' },
  { nr: 4, sektion: 'Organisation', label: 'Medarbejdere og uddannelse', spoergsmaal: 'Kun medarbejdere med gyldigt AMU 22907 bevis må udføre autorisationskrævende asbestarbejde. Bilag 03 viser de registrerede personer.' },
  { nr: 5, sektion: 'Organisation', label: 'Administration', spoergsmaal: 'KLS nævner ingen administrativ medarbejder i organisationen.' },
  { nr: 6, sektion: 'Organisation', label: 'Federico Orlandi, AMU 22907', spoergsmaal: 'Bevis udstedt 09.09.2026. Kopi af beviset lægges i KLS under bilag 03.' },
  { nr: 7, sektion: 'Opbevaring', label: 'Opbevaring af dokumenter', spoergsmaal: 'KLS og skemaer ligger på asbestportalen med daglig backup på Microsoft OneDrive, mappen 99-ASBEST-BOT.' },
  { nr: 8, sektion: 'Opbevaring', label: 'Backup', spoergsmaal: 'Daglig backup på Microsoft OneDrive, mappen 99-ASBEST-BOT.' },
  { nr: 9, sektion: 'Opbevaring', label: 'Dato for ibrugtagning af KLS', spoergsmaal: 'KLS er gældende fra 11.12.2026.' },
  { nr: 10, sektion: 'Helbred', label: 'Helbredsundersøgelse', spoergsmaal: 'Alle ansatte tilbydes helbredsundersøgelse før opstart og derefter mindst hvert 3. år. Protokol og helbredsoplysninger ligger ikke i portalen.' },
  { nr: 11, sektion: 'Udstyr', label: 'H-støvsuger', spoergsmaal: 'Ronda H 200 Power, 4 stk. Ejes. Serienummer skrives her, når det er registreret ved eftersyn.' },
  { nr: 12, sektion: 'Udstyr', label: 'Luftrenser', spoergsmaal: 'Miljøbox med HEPA 13 lejes til formålet. Kontrol ved modtagelse. Afkast til det fri.' },
  { nr: 13, sektion: 'Udstyr', label: 'Sluse og miljøvogn', spoergsmaal: '3-kammersluse AL 300 og Stork Asbestsluse (Stroxx). Miljøvogn med bad og to omklædningsrum. Efter opgave.' },
  { nr: 14, sektion: 'Udstyr', label: 'Åndedrætsværn', spoergsmaal: 'Helmaske: OX-ON Turboenhed TECMEN Air Kit Comfort med P3-filter. Daglig kontrol før brug.' },
  { nr: 15, sektion: 'Udstyr', label: 'Dragter, handsker og fodtøj', spoergsmaal: 'Beskyttelsesdragt type 5/6: OS Worklife Safe 56. Kasseres som asbestaffald efter hver arbejdsgang.' },
  { nr: 16, sektion: 'Udstyr', label: 'Stillads, lift og faldsikring', spoergsmaal: 'Stillads med telt-i-telt overdækning lejes til formålet efter opgave, sammen med materialetårn, minilæsser og langsomtgående dyksav.' },
  { nr: 17, sektion: 'Udstyr', label: 'Serviceintervaller', spoergsmaal: 'Eftersyn efter leverandørens anvisning og mindst én gang årligt af den fagligt ansvarlige. Defekt udstyr mærkes DEFEKT.' },
  { nr: 18, sektion: 'Ledelse', label: 'Måned for ledelsesevaluering', spoergsmaal: 'Ledelsens evaluering afholdes årligt i december med direktøren og FA/KLSA. Referat på bilag 06.' },
  { nr: 19, sektion: 'Kontrolinstans', label: 'Kontaktperson hos kontrolinstansen', spoergsmaal: 'Byggeriets Kvalitetskontrol A/S er kontrolinstans. En navngiven kontaktperson står ikke i KLS.' },
  { nr: 20, sektion: 'Kontrolinstans', label: 'Aftale med kontrolinstansen', spoergsmaal: 'Certificeringsaftalen er indgået 11.12.2026. Kontrolinstansen forestår forhåndsgodkendelse, endelig godkendelse senest 1 år efter autorisation og efterprøvning mindst hvert 2. år.' },
  { nr: 21, sektion: 'Underleverandører', label: 'Underleverandører og indlejet personale', spoergsmaal: 'Arbejdet udføres som udgangspunkt med egne ansatte. Indleje kræver bilag 09. Underentreprenører skal have egen asbestautorisation.' },
  { nr: 22, sektion: 'Prøver', label: 'Prøvetager', spoergsmaal: 'Ved tvivl udtager den fagligt ansvarlige materialeprøver. Fliser og gulv: hvert lag. Tag: tagplader og loftrum.' },
  { nr: 23, sektion: 'Prøver', label: 'Akkrediteret laboratorium', spoergsmaal: 'Analysen udføres på et akkrediteret laboratorium. Laboratoriets navn vælges pr. sag.' },
  { nr: 24, sektion: 'Affald', label: 'Affaldstransportør og modtager', spoergsmaal: 'Asbestaffald bortskaffes efter kommunens anvisning. Transportør og modtager står på den enkelte sag.' },
  { nr: 25, sektion: 'Affald', label: 'Affaldsemballage', spoergsmaal: 'Egnede asbest big bags. Affald befugtes efter behov, lukkes, mærkes og opbevares aflåst.' },
  { nr: 26, sektion: 'Tilsyn', label: 'Tilsynsfrekvens', spoergsmaal: 'Tilsyn ved opstart, dagligt under udførelsen og ved ændringer eller uforudsete hændelser. Bilag 08A for tag, bilag 08B for indvendigt arbejde.' },
  { nr: 27, sektion: 'Organisation', label: 'Kompetenceniveau 1 til 4', spoergsmaal: 'Ole Christian Quitzau er niveau 4. Federico Orlandi er niveau 2. Forsegling og vedligehold er ikke omfattet.' },
  { nr: 28, sektion: 'Udstyr', label: 'Vaskeri', spoergsmaal: 'Genbrugstøj er ikke relevant. Arbejdstøjet kasseres efter hver arbejdsgang.' },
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

function dok(id, nr, titel, kategori, opbevaring, grundlag, fil = false) {
  return {
    id, nr, titel, kategori, opbevaring, grundlag, fil,
    version: 'KLS',
    dato: '11.12.2026',
    status: 'Gældende',
  };
}

export const DOKUMENTER = [
  dok('kls', 'KLS', 'Kvalitetshåndbog for asbestarbejde', 'Kvalitetshåndbog', 'Minimum 5 år', 'BEK 725 med ændring ved BEK 1312', true),
  dok('b01', 'Bilag 01', 'Aftaleseddel', 'Sagsbilag', '10 år', 'Sagsdokumentation'),
  dok('b02', 'Bilag 02', 'Regelgrundlag, asbestområdet', 'Styring', 'Minimum 5 år', 'Gennemgås mindst én gang årligt'),
  dok('b03', 'Bilag 03', 'Kompetenceskema, medarbejdere', 'Styring', 'Minimum 5 år', 'Uddannelsesbeviser'),
  dok('b04', 'Bilag 04', 'Hygiejneforanstaltninger og værnemidler', 'Styring', 'Minimum 5 år', 'Udstyrseftersyn'),
  dok('b05', 'Bilag 05', 'Forundersøgelser og projektgennemgang', 'Sagsbilag', '10 år', 'Sagsdokumentation'),
  dok('b06', 'Bilag 06', 'Ledelsens evaluering', 'Styring', 'Minimum 5 år', 'Årlig evaluering i december'),
  dok('b07', 'Bilag 07', 'Afvigelsesrapport', 'Styring', '10 år', 'Afvigelser og klager'),
  dok('b08', 'Bilag 08', 'Proces- og slutevaluering, asbestarbejde', 'Sagsbilag', '10 år', 'Sagsdokumentation'),
  dok('b08a', 'Bilag 08A', 'Tilsynsskema, tag (eternit bølgeplader og eternitskifer)', 'Sagsbilag', '10 år', 'Sagsdokumentation, samme tid som bilag 08'),
  dok('b08b', 'Bilag 08B', 'Tilsynsskema, fliser, fliseklæb og gulvbelægning', 'Sagsbilag', '10 år', 'Sagsdokumentation, samme tid som bilag 08'),
  dok('b09', 'Bilag 09', 'Lejeaftale, indlejet arbejdskraft', 'Styring', 'Minimum 5 år', 'Lejeaftaler, BEK 723 § 18'),
  dok('b10', 'Bilag 10', 'Anmeldelse af asbestarbejde til AT (intern kopi)', 'Sagsbilag', '10 år', 'Sagsdokumentation'),
  dok('b11', 'Bilag 11', 'Arbejdsplan for asbestarbejdet og rengøringen', 'Sagsbilag', '10 år', 'Sagsdokumentation'),
];

export const UDSTYR = [
  ['H-støvsuger, filter klasse H', 'Ronda H 200 Power, 4 stk.', 'Ejes', 'Eftersyn efter leverandørens anvisning og mindst én gang om året. Daglig kontrol af filter, slange og kontrolanordning. Ikke til vådt materiale.'],
  ['Luftrenser / miljøboks HEPA 13', 'Miljøbox', 'Lejes til formålet', 'Kontrol ved modtagelse. Afkast til det fri.'],
  ['3-kammersluse', '3-kammersluse AL 300 og Stork Asbestsluse (Stroxx)', 'Efter opgave', 'Rengjort efter seneste sag.'],
  ['Miljøvogn (bad og 2 omklædningsrum)', 'Miljøvogn', 'Efter opgave', 'Bruges på tagsager og hvor KLS kræver bad og to omklædningsrum.'],
  ['Åndedrætsværn', 'Helmaske: OX-ON Turboenhed TECMEN Air Kit Comfort med P3-filter', 'Daglig kontrol før brug', 'Daglig inspektion af turboenhed og P3-filter.'],
  ['Engangsdragter type 5/6, handsker, fodtøj', 'OS Worklife Safe 56 beskyttelsesdragt, hvid', 'Forbrug', 'Kasseres som asbestaffald efter hver arbejdsgang.'],
  ['Affaldsemballage og asbesttape', 'Egnede asbest big bags', 'Forbrug', 'Lukkede og mærkede. Opbevares aflåst.'],
  ['Stillads / lift (tag)', 'Stillads med komplet telt-i-telt overdækning, materialetårn til nedkraning af big bags, minilæsser med lukket hus og filterindsugning, langsomtgående dyksav', 'Lejes til formålet efter opgave', ''],
  ['Vaskeri (genbrugstøj)', 'Ikke relevant', 'Ikke relevant', 'Arbejdstøjet kasseres efter hver arbejdsgang.'],
];

export const OPBEVARING = [
  ['Gældende og udgået KLS', 'Minimum 5 år'],
  ['Uddannelsesbeviser', 'Minimum 5 år'],
  ['Udstyrseftersyn', 'Minimum 5 år'],
  ['Lejeaftaler', 'Minimum 5 år'],
  ['Ledelsens evaluering', 'Minimum 5 år'],
  ['Rapporter fra kontrolinstansen', 'Minimum 5 år'],
  ['Sagsdokumentation (bilag 01, 05, 08, 08A, 08B, 10 og 11)', '10 år'],
  ['Afvigelser (bilag 07) og klager', '10 år'],
  ['Asbestprotokol og helbredsoplysninger', 'Mindst 40 år efter udsættelsens ophør, fortroligt og adskilt fra KLS'],
];

export const REGLER = [
  ['BEK nr. 1328 af 19.11.2025', 'Asbest i arbejdsmiljøet', 'Gælder til 31.12.2026'],
  ['BEK nr. 1002 af 12.11.2026', 'Asbest i arbejdsmiljøet', 'Gælder fra 1.1.2027'],
  ['BEK nr. 723 af 12.6.2024', 'Autorisation og godkendelse af fagligt ansvarlige', 'Gældende'],
  ['BEK nr. 725 af 12.6.2024 med ændring ved BEK nr. 1312 af 18.11.2025', 'Kvalitetsledelsessystemer for autoriserede virksomheder', 'Nyt bilag 1 fra 21.12.2025'],
  ['BEK nr. 613 af 29.6.2026', 'Grænseværdi for asbest, 0,003 fiber/cm³', 'Gældende'],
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
      stilling: 'Fagligt ansvarlig og KLS-ansvarlig',
      bevis: 'AMU 22907 (bevis udstedt 07.12.2026). AMU 22276 (bevis udstedt 09.12.2026).',
      niveauer: { indv: '4', indvMindre: '4', udv: '4', udvMindre: '4', kls: '4' },
    },
    {
      id: 'federico',
      fast: true,
      navn: 'Federico Orlandi',
      stilling: 'Direktør og stedfortræder',
      bevis: 'AMU 22907 (bevis udstedt 09.09.2026).',
      niveauer: { indv: '2', indvMindre: '2', udv: '2', udvMindre: '2', kls: '2' },
    },
  ];
}

function defaultKls() {
  return {
    hjemmeside: COMPANY.portal,
    typiskeKunder: 'Private og offentlige bygherrer i hele Danmark.',
    arbejdsleder: 'ingen',
    arbejdslederNavn: '',
    arbejdslederOpgaver: '',
    admin: 'ingen',
    adminNavn: '',
    medarbejdereKomplet: 'ja',
    federicoDato: '2026-09-09',
    federicoBestaaet: 'ja',
    opbevaring: 'Elektronisk på virksomhedens asbestportal med daglig backup på Microsoft OneDrive, mappen 99-ASBEST-BOT. Systemet er tilgængeligt for alle medarbejdere, Sikkerhedsstyrelsen og kontrolinstansen.',
    backup: 'Daglig backup på Microsoft OneDrive, mappen 99-ASBEST-BOT.',
    klsStart: '2026-12-11',
    klsDele: 'alle',
    klsDeleTekst: '',
    helbred: 'Alle ansatte tilbydes helbredsundersøgelse før opstart af asbestarbejde og derefter mindst hvert 3. år. Asbestprotokol og helbredsoplysninger opbevares fortroligt og adskilt fra KLS i mindst 40 år efter udsættelsens ophør.',
    hFabrikat: 'Ronda',
    hModel: 'H 200 Power, 4 stk.',
    hSerie: '',
    hEftersyn: 'Eftersyn efter leverandørens anvisning og mindst én gang om året. Daglig kontrol af filter, slange og kontrolanordning.',
    luftStatus: 'lejes',
    luftTekst: 'Miljøbox, HEPA 13. Lejes til formålet. Kontrol ved modtagelse. Afkast til det fri.',
    sluseStatus: 'opgave',
    sluseTekst: '3-kammersluse AL 300 og Stork Asbestsluse (Stroxx). Miljøvogn med bad og to omklædningsrum. Efter opgave. Rengjort efter seneste sag.',
    aandedraet: 'Helmaske: OX-ON Turboenhed TECMEN Air Kit Comfort med P3-filter. Daglig kontrol af turboenhed og P3-filter før brug.',
    dragter: 'Beskyttelsesdragt type 5/6: OS Worklife Safe 56, hvid. Forbrug. Kasseres som asbestaffald efter hver arbejdsgang.',
    stillads: 'Stillads med komplet telt-i-telt overdækning, materialetårn til nedkraning af big bags, minilæsser med lukket hus og filterindsugning samt langsomtgående dyksav. Lejes til formålet efter opgave.',
    service: 'Udstyret efterses efter leverandørens anvisning og mindst én gang årligt af den fagligt ansvarlige. Lejet udstyr kontrolleres for funktion og renhed før ibrugtagning. Defekt udstyr mærkes straks DEFEKT og tages ud af drift.',
    evalMaaned: '12',
    kiKontakt: 'Ikke navngivet i KLS.',
    kiAftale: '2026-12-11',
    kiForhaand: '',
    kiForhaandIkke: true,
    underlev: 'nej',
    underlevHvem: '',
    proevetager: 'Ved tvivl udtager den fagligt ansvarlige materialeprøver til analyse på akkrediteret laboratorium. Fliser og gulv: hvert lag. Tag: tagplader og loftrum.',
    laboratorium: 'Akkrediteret laboratorium. Navnet vælges pr. sag.',
    affaldNavn: 'Asbestaffald bortskaffes efter kommunens anvisning. Transportør og modtageanlæg fremgår af den enkelte sag.',
    emballage: 'Egnede asbest big bags. Affald befugtes efter behov, emballeres i lukkede, mærkede asbestsække eller big bags og opbevares aflåst.',
    tilsyn: 'Den fagligt ansvarlige fører tilsyn ved opstart, dagligt under udførelsen samt ved ændringer eller uforudsete hændelser. Tilsyn dokumenteres på bilag 08A for tag og bilag 08B for indvendigt arbejde.',
    vaskeri: 'nej',
    vaskeriNavn: '',
    medarbejdere: defaultMedarbejdere(),
  };
}

export function defaultState() {
  return {
    schema: 2,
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
  const migrate = raw.schema !== 2;
  const kls = defaultKls();
  const rawKls = raw.kls && typeof raw.kls === 'object' ? raw.kls : {};
  if (!migrate) {
    for (const key of Object.keys(kls)) {
      if (key === 'medarbejdere') continue;
      if (key === 'kiForhaandIkke') {
        kls.kiForhaandIkke = rawKls.kiForhaandIkke === true;
        continue;
      }
      if (typeof rawKls[key] === 'string') kls[key] = rawKls[key];
    }
  }
  const incoming = Array.isArray(rawKls.medarbejdere) ? rawKls.medarbejdere : [];
  const extras = incoming.filter((m) => m && m.id !== 'ole' && m.id !== 'federico').map((m) => normalizeMed(m));
  if (migrate) {
    kls.medarbejdere = [...defaultMedarbejdere(), ...extras];
  } else {
    const oleRaw = incoming.find((m) => m?.id === 'ole');
    const fedRaw = incoming.find((m) => m?.id === 'federico');
    kls.medarbejdere = [
      normalizeMed(oleRaw, base.kls.medarbejdere[0]),
      normalizeMed(fedRaw, base.kls.medarbejdere[1]),
      ...extras,
    ];
  }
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
    schema: 2,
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
    case 11: return t(k.hFabrikat) !== '' && t(k.hModel) !== '' && t(k.hEftersyn) !== '';
    case 12: return (k.luftStatus === 'ejes' || k.luftStatus === 'lejes') && t(k.luftTekst) !== '';
    case 13: return (k.sluseStatus === 'ejes' || k.sluseStatus === 'bygger' || k.sluseStatus === 'lejes' || k.sluseStatus === 'opgave') && t(k.sluseTekst) !== '';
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
  return `${String(Number(d)).padStart(2, '0')}.${String(Number(m)).padStart(2, '0')}.${y}`;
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
      if (k.underlev === 'nej') return 'Som udgangspunkt egne ansatte. Indleje kræver skriftlig lejeaftale (bilag 09). Underentreprenører kun med egen asbestautorisation.';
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
      if (k.vaskeri === 'nej') return 'Ikke relevant. Arbejdstøjet kasseres efter hver arbejdsgang.';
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
  if (v === 'opgave') return 'Efter opgave';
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
    schema: 2,
    virksomhed: 'Zenko Danmark ApS',
    cvr: '42285757',
    klsVersion: 'KLS',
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
