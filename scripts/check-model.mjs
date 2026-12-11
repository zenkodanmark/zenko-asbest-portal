import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { PNG } from 'pngjs';
import jsQR from 'jsqr';
import { applyBind } from '../src/bind.js';
import { BILAG_05, BILAG_08, BILAG_08A, BILAG_08B } from '../src/checklists.js';
import {
  COMPANY, DOKUMENTER, GULE, NIVEAU_KOLONNER, SEKTIONER, UDSTYR, defaultState, fieldStats, isFilled,
  klsCsv, normalize, safeUrl, sagerCsv, svarTekst, tomSag,
} from '../src/model.js';

const assert = {
  equal(actual, expected, message) {
    if (actual !== expected) throw new Error(`${message || 'equal'}: ${actual} !== ${expected}`);
  },
  ok(value, message) {
    if (!value) throw new Error(message || 'expected truthy');
  },
};

const state = defaultState();
const stats = fieldStats(state);
assert.equal(GULE.length, 28, '28 felter');
assert.equal(stats.iAlt, 28, 'tælling');
assert.equal(stats.aabne, 0, 'stamdata fra KLS');
assert.equal(stats.udfyldt, 28, 'alle udfyldt');
assert.equal(state.schema, 2, 'schema');
assert.equal(COMPANY.direktor, 'Federico Orlandi', 'direktør');
assert.equal(COMPANY.fa, 'Ole Christian Quitzau', 'FA');
assert.equal(COMPANY.klsa, 'Ole Christian Quitzau', 'KLSA');
assert.equal(COMPANY.dato, '11.12.2026', 'ikraft');
assert.equal(COMPANY.kiAftale, '11.12.2026', 'aftaledato');
assert.equal(state.kls.medarbejdere[0].niveauer.udv, '4', 'Ole niveau 4');
assert.equal(state.kls.medarbejdere[1].niveauer.indv, '2', 'Federico niveau 2');
assert.equal(state.kls.federicoDato, '2026-09-09', 'Federico bevis');
assert.equal(UDSTYR[0][1].includes('Ronda H 200 Power'), true, 'støvsuger');
assert.equal(DOKUMENTER.every((dok) => dok.status === 'Gældende' && dok.version === 'KLS' && dok.dato === '11.12.2026'), true, 'bilag');

const nrs = SEKTIONER.flatMap((sektion) => sektion.nrs);
assert.equal(nrs.length, 28, 'sektioner dækker 28');
assert.equal([...nrs].sort((a, b) => a - b).join(','), Array.from({ length: 28 }, (_, i) => i + 1).join(','), 'nr 1 til 28 én gang');

assert.ok(applyBind(state, 'kls:hjemmeside', 'Ingen'), 'hjemmeside');
assert.equal(isFilled(1, state), true, 'felt 1');
assert.equal(fieldStats(state).aabne, 0, 'stadig udfyldt');

assert.ok(applyBind(state, 'kls:arbejdsleder', 'ja'));
assert.equal(isFilled(3, state), false, 'navn mangler');
applyBind(state, 'kls:arbejdslederNavn', 'Formand');
applyBind(state, 'kls:arbejdslederOpgaver', 'Tilsyn på pladsen');
assert.equal(isFilled(3, state), true, 'felt 3');

applyBind(state, 'kls:kiForhaandIkke', true);
assert.equal(state.kls.kiForhaandIkke, true, 'checkbox');
applyBind(state, 'kls:kiAftale', '2026-12-01');
assert.equal(isFilled(20, state), true, 'felt 20');

for (const person of state.kls.medarbejdere) {
  for (const [col] of NIVEAU_KOLONNER) applyBind(state, `med:${person.id}:niveau:${col}`, '3');
}
assert.equal(isFilled(27, state), true, 'felt 27');
assert.equal(isFilled(4, state), true, 'listen er komplet');
applyBind(state, 'kls:federicoDato', '');
assert.equal(isFilled(4, state), false, 'Federico mangler dato');
assert.equal(isFilled(6, state), false, 'felt 6 tomt');
applyBind(state, 'kls:federicoDato', '2026-09-09');
applyBind(state, 'kls:federicoBestaaet', 'ja');
assert.equal(isFilled(6, state), true, 'felt 6');
assert.equal(isFilled(4, state), true, 'felt 4');

const sag = tomSag();
state.sager.push(sag);
assert.ok(applyBind(state, `sag:${sag.id}:str:adresse`, 'Eksempelvej 1'));
assert.ok(applyBind(state, `sag:${sag.id}:b05:aftale-klar:status`, 'ok'));
assert.ok(applyBind(state, `sag:${sag.id}:b05:aftale-klar:note`, 'Klar'));
assert.equal(sag.b05['aftale-klar'].status, 'ok');
assert.equal(applyBind(state, `sag:${sag.id}:b05:findes-ikke:status`, 'ok'), false, 'ukendt punkt afvises');
assert.equal(applyBind(state, 'doc:b01', 'javascript:alert(1)'), true, 'link gemmes som tekst');
assert.equal(safeUrl('javascript:alert(1)'), '', 'farligt link vises ikke');
assert.ok(safeUrl('https://example.com/a').startsWith('https://'), 'https link');

const roundtrip = normalize(JSON.parse(JSON.stringify({ schema: 2, kls: state.kls, sager: state.sager, dokumentLinks: state.dokumentLinks })));
assert.equal(roundtrip.sager[0].adresse, 'Eksempelvej 1', 'import bevarer sag');
assert.equal(roundtrip.kls.medarbejdere[0].id, 'ole', 'Ole bevares');
assert.equal(roundtrip.kls.hjemmeside, 'Ingen', 'felt bevares');
const migrated = normalize({
  schema: 1,
  kls: {
    hjemmeside: 'gammel',
    federicoDato: '',
    medarbejdere: [{ id: 'ole', niveauer: { indv: '1' } }, { id: 'ekstra', navn: 'Ekstra' }],
  },
  sager: [{ id: 's1', adresse: 'Bevares 2' }],
});
assert.equal(migrated.schema, 2, 'migration schema');
assert.equal(migrated.kls.hjemmeside, COMPANY.portal, 'migration stamdata');
assert.equal(migrated.kls.medarbejdere[0].niveauer.indv, '4', 'Ole efter migration');
assert.equal(migrated.kls.medarbejdere[2].navn, 'Ekstra', 'ekstra medarbejder');
assert.equal(migrated.sager[0].adresse, 'Bevares 2', 'sag bevares ved migration');

const csv = klsCsv(state);
assert.ok(csv.charCodeAt(0) === 0xfeff, 'BOM');
assert.equal(csv.trim().split(/\r\n/).length, 29, 'csv rækker');
assert.ok(sagerCsv(state).includes('Eksempelvej 1'), 'sags-csv');
assert.ok(svarTekst(1, state).includes('Ingen'), 'svar');

assert.equal(DOKUMENTER.length, 14, '14 dokumenter');
assert.equal(BILAG_05.length, 31, 'bilag 05');
assert.equal(BILAG_08.length, 26, 'bilag 08');
assert.equal(BILAG_08A.length, 16, 'bilag 08A');
assert.equal(BILAG_08B.length, 15, 'bilag 08B');

const root = path.resolve(import.meta.dirname, '..');
const files = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', '.git', 'docs'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (/\.(js|mjs|css|html|md|yml|svg)$/.test(entry.name)) files.push(full);
  }
}
await walk(root);
const bad = [];
for (const file of files) {
  const text = await readFile(file, 'utf8');
  if (text.includes('\u2013') || text.includes('\u2014') || text.includes('\u2212')) bad.push(file);
  if (/\b\d{6}-\d{4}\b/.test(text)) bad.push(`${file} cpr-mønster`);
  const low = text.toLowerCase();
  const forbudt = [
    'ud' + 'kast',
    'kursus' + 'materiale',
    'kursets ' + 'skabelon',
    'rev. ' + '0.3',
    'rev. ' + 'b',
    'version ' + '0.3',
    'v' + '0.3',
  ];
  for (const ord of forbudt) {
    if (low.includes(ord)) bad.push(`${file} ${ord}`);
  }
}
assert.equal(bad.length, 0, `ulovlige tegn: ${bad.join(', ')}`);

const authSrc = await readFile(path.join(root, 'src/auth.js'), 'utf8');
assert.equal(authSrc.includes('PASS_HASH'), false, 'fast kodeord er fjernet');
assert.equal(files.some((file) => file.endsWith(`${path.sep}src${path.sep}auth.js`)), true, 'auth.js er med i gennemgangen');

const memory = new Map();
globalThis.localStorage = {
  getItem(key) { return memory.has(key) ? memory.get(key) : null; },
  setItem(key, value) { memory.set(key, String(value)); },
  removeItem(key) { memory.delete(key); },
};
const auth = await import('../src/auth.js');
assert.equal(auth.hasPassword(), false, 'intet kodeord endnu');
await auth.savePassword('test-port');
assert.equal(auth.hasPassword(), true, 'hash er gemt');
assert.equal(memory.get(auth.HASH_KEY) === 'test-port', false, 'klartekst gemmes ikke');
assert.equal(await auth.passwordMatches('test-port'), true, 'rigtigt kodeord');
assert.equal(await auth.passwordMatches('andet-ord'), false, 'forkert kodeord');
auth.clearPassword();
assert.equal(auth.hasPassword(), false, 'kodeord er ryddet');
assert.equal(memory.has('zenko-asbest-portal-v1'), false, 'nulstil rører ikke andre nøgler ved at oprette dem');

const liveUrl = 'https://zenkodanmark.github.io/zenko-asbest-portal/sag/demo-ny-skolegade/';
const demo = JSON.parse(await readFile(path.join(root, 'data', 'demo-ny-skolegade.json'), 'utf8'));
assert.equal(demo.demo, true, 'demo');
assert.equal(demo.liveUrl, liveUrl, 'live url');
assert.equal(demo.sektioner.length, 14, '14 sektioner');
const demoTekst = JSON.stringify(demo);
for (const ord of ['Quitzau', 'Federico', 'Orlandi', 'Ole Christian']) {
  assert.equal(demoTekst.includes(ord), false, `navn i demo: ${ord}`);
}
const sagHtml = await readFile(path.join(root, 'public', 'sag', 'demo-ny-skolegade', 'index.html'), 'utf8');
const plakatHtml = await readFile(path.join(root, 'public', 'sag', 'demo-ny-skolegade', 'plakat.html'), 'utf8');
assert.equal(sagHtml.includes('Ring 112'), true, 'nød');
assert.equal(sagHtml.includes('main.js'), false, 'ingen portal-js');
assert.equal(sagHtml.includes('kodeord'), false, 'intet kodeord på sagen');
assert.equal(plakatHtml.includes('ASBESTARBEJDE'), true, 'plakat');
assert.equal(plakatHtml.includes(liveUrl), true, 'plakat url');
const png = PNG.sync.read(await readFile(path.join(root, 'public', 'sag', 'demo-ny-skolegade', 'qr.png')));
const kode = jsQR(Uint8ClampedArray.from(png.data), png.width, png.height);
assert.equal(kode && kode.data, liveUrl, `qr afkodet: ${kode && kode.data}`);

console.log('check-model: ok');
