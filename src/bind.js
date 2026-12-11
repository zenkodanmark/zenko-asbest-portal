import { CHECK_KEYS } from './checklists.js';
import { DOC_IDS, NIVEAU_KOLONNER, STATUSER, TYPER } from './model.js';

const KLS_KEYS = new Set([
  'hjemmeside', 'typiskeKunder', 'arbejdsleder', 'arbejdslederNavn', 'arbejdslederOpgaver',
  'admin', 'adminNavn', 'medarbejdereKomplet', 'federicoDato', 'federicoBestaaet',
  'opbevaring', 'backup', 'klsStart', 'klsDele', 'klsDeleTekst', 'helbred',
  'hFabrikat', 'hModel', 'hSerie', 'hEftersyn', 'luftStatus', 'luftTekst',
  'sluseStatus', 'sluseTekst', 'aandedraet', 'dragter', 'stillads', 'service',
  'evalMaaned', 'kiKontakt', 'kiAftale', 'kiForhaand', 'underlev', 'underlevHvem',
  'proevetager', 'laboratorium', 'affaldNavn', 'emballage', 'tilsyn', 'vaskeri', 'vaskeriNavn',
]);

const ENUM = {
  arbejdsleder: ['', 'ingen', 'ja'],
  admin: ['', 'ingen', 'ja'],
  medarbejdereKomplet: ['', 'ja', 'nej'],
  federicoBestaaet: ['', 'ja', 'nej'],
  klsDele: ['', 'alle', 'delvist'],
  luftStatus: ['', 'ejes', 'lejes'],
  sluseStatus: ['', 'ejes', 'bygger', 'lejes', 'opgave'],
  underlev: ['', 'nej', 'ja'],
  vaskeri: ['', 'nej', 'ja'],
  evalMaaned: ['', ...Array.from({ length: 12 }, (_, i) => String(i + 1))],
};

const SAG_STR = new Set(['sagsnr', 'adresse', 'postnr', 'by', 'omraader', 'materialer', 'maengde', 'bygherre', 'entreprise', 'aftaleDato', 'fra', 'til', 'beskrivelse', 'betaling', 'pris', 'moms', 'iAlt', 'betalingsbetingelse', 'sikkerhed', 'b05ekstra']);
const AN_KEYS = new Set(['kontakt', 'telefon', 'omraader', 'start', 'slut', 'antal', 'personer', 'asbesttype', 'art', 'a', 'b', 'c', 'd', 'e', 'f', 'virkDato', 'kvittering', 'ny', 'navn', 'dato']);
const AFF_KEYS = new Set(['kvittering', 'tilladelse', 'modtager', 'noter']);
const PLAN_KEYS = new Set(['arbejdssted', 'art', 'omfang', 'metoder', 'beskyttelse', 'hygiejne', 'vaernemidler', 'rengoring', 'hvemRengor', 'stov', 'affald', 'anmeldelse', 'noed', 'dato']);
const KS_KEYS = new Set(['navn', 'dato', 'noter']);
const FRI_STR = new Set(['dato', 'tid', 'navn', 'noter']);
const TIL_STR = new Set(['dato', 'kl', 'navn', 'rolle', 'personer', 'fund', 'handling', 'instruktion', 'signatur', 'signDato']);
const AFV_STR = new Set(['dato', 'konstateret', 'beskrivelse', 'aarsag', 'korrektion', 'korrektionDato', 'korrigerende', 'korrigerendeDato', 'opfoelgning', 'lukket', 'lukketDato', 'ledelse', 'ledelseDato']);
const GRUNDLAG = new Set(['ab18', 'abForbruger', 'andet']);
const NIVEAU = new Set(NIVEAU_KOLONNER.map(([col]) => col));

function sag(state, id) {
  return state.sager.find((item) => item.id === id) || null;
}

function setCheck(map, key, allowed, part, value) {
  if (!allowed.has(key)) return false;
  if (!map[key]) map[key] = { status: '', note: '' };
  if (part === 'status') {
    map[key].status = ['ok', 'ej', 'ir'].includes(value) ? value : '';
    return true;
  }
  if (part === 'note' && typeof value === 'string') {
    map[key].note = value;
    return true;
  }
  return false;
}

export function applyBind(state, path, value) {
  const parts = String(path || '').split(':');
  if (parts[0] === 'kls' && parts.length === 2) {
    const key = parts[1];
    if (key === 'kiForhaandIkke') {
      state.kls.kiForhaandIkke = value === true;
      return true;
    }
    if (!KLS_KEYS.has(key)) return false;
    if (ENUM[key] && !ENUM[key].includes(value)) return false;
    state.kls[key] = typeof value === 'string' ? value : '';
    return true;
  }
  if (parts[0] === 'med' && parts.length === 3) {
    const person = state.kls.medarbejdere.find((item) => item.id === parts[1]);
    if (!person || !['navn', 'stilling', 'bevis'].includes(parts[2])) return false;
    if (typeof value !== 'string') return false;
    person[parts[2]] = value;
    return true;
  }
  if (parts[0] === 'med' && parts.length === 4 && parts[2] === 'niveau') {
    const person = state.kls.medarbejdere.find((item) => item.id === parts[1]);
    if (!person || !NIVEAU.has(parts[3])) return false;
    person.niveauer[parts[3]] = ['1', '2', '3', '4'].includes(value) ? value : '';
    return true;
  }
  if (parts[0] === 'doc' && parts.length === 2) {
    if (!DOC_IDS.has(parts[1]) || typeof value !== 'string') return false;
    state.dokumentLinks[parts[1]] = value;
    return true;
  }
  if (parts[0] !== 'sag' || parts.length < 4) return false;
  const current = sag(state, parts[1]);
  if (!current) return false;
  const kind = parts[2];
  if (kind === 'str' && parts.length === 4 && SAG_STR.has(parts[3]) && typeof value === 'string') {
    current[parts[3]] = value;
    return true;
  }
  if (kind === 'type' && parts.length === 3 && TYPER.includes(value)) {
    current.type = value;
    return true;
  }
  if (kind === 'status' && parts.length === 3 && STATUSER.includes(value)) {
    current.status = value;
    return true;
  }
  if (kind === 'bool' && parts[3] === 'forundersogelseVedlagt') {
    current.forundersogelseVedlagt = value === true;
    return true;
  }
  if (kind === 'grundlag' && GRUNDLAG.has(parts[3])) {
    current.grundlag[parts[3]] = value === true;
    return true;
  }
  if (kind === 'an' && AN_KEYS.has(parts[3]) && typeof value === 'string') {
    current.an[parts[3]] = value;
    return true;
  }
  if (kind === 'aff' && parts[3] === 'anmeldt' && ['', 'ja', 'nej'].includes(value)) {
    current.aff.anmeldt = value;
    return true;
  }
  if (kind === 'aff' && parts[3] === 'bortskaffes' && ['', 'zenko', 'bygherre'].includes(value)) {
    current.aff.bortskaffes = value;
    return true;
  }
  if (kind === 'aff' && AFF_KEYS.has(parts[3]) && typeof value === 'string') {
    current.aff[parts[3]] = value;
    return true;
  }
  if (kind === 'plan' && PLAN_KEYS.has(parts[3]) && typeof value === 'string') {
    current.plan[parts[3]] = value;
    return true;
  }
  if (kind === 'ks' && parts[3] === 'resultat' && ['', 'godkendt', 'ikke'].includes(value)) {
    current.ks.resultat = value;
    return true;
  }
  if (kind === 'ks' && KS_KEYS.has(parts[3]) && typeof value === 'string') {
    current.ks[parts[3]] = value;
    return true;
  }
  if (kind === 'fri' && ['ok', 'gentaget'].includes(parts[3]) && ['', 'ja', 'nej'].includes(value)) {
    current.fri[parts[3]] = value;
    return true;
  }
  if (kind === 'fri' && ['bygherre', 'kommune'].includes(parts[3]) && ['', 'ja', 'nej', 'ikke-kraevet'].includes(value)) {
    current.fri[parts[3]] = value;
    return true;
  }
  if (kind === 'fri' && FRI_STR.has(parts[3]) && typeof value === 'string') {
    current.fri[parts[3]] = value;
    return true;
  }
  if (kind === 'b05' && parts.length === 5) {
    return setCheck(current.b05, parts[3], CHECK_KEYS.b05, parts[4], value);
  }
  if (kind === 'ksp' && parts.length === 5) {
    return setCheck(current.ks.punkter, parts[3], CHECK_KEYS.ks, parts[4], value);
  }
  if (kind === 'til' && parts.length === 6 && parts[4] === 'str') {
    const row = current.tilsyn.find((item) => item.id === parts[3]);
    if (!row || !TIL_STR.has(parts[5]) || typeof value !== 'string') return false;
    row[parts[5]] = value;
    return true;
  }
  if (kind === 'til' && parts.length === 7 && parts[4] === 'p') {
    const row = current.tilsyn.find((item) => item.id === parts[3]);
    if (!row) return false;
    const allowed = row.skema === '08B' ? CHECK_KEYS['08B'] : CHECK_KEYS['08A'];
    return setCheck(row.punkter, parts[5], allowed, parts[6], value);
  }
  if (kind === 'afv' && parts.length === 5) {
    const row = current.afvigelser.find((item) => item.id === parts[3]);
    if (!row || !AFV_STR.has(parts[4]) || typeof value !== 'string') return false;
    row[parts[4]] = value;
    return true;
  }
  return false;
}
