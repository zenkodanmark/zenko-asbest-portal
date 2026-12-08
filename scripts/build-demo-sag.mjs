import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(root, 'data', 'demo-ny-skolegade.json');
const outDir = path.join(root, 'public', 'sag', 'demo-ny-skolegade');
const sag = JSON.parse(await readFile(dataPath, 'utf8'));

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function winAnsi(value) {
  const map = { æ: '\u00e6', ø: '\u00f8', å: '\u00e5', Æ: '\u00c6', Ø: '\u00d8', Å: '\u00c5' };
  let out = '';
  for (const ch of String(value)) out += map[ch] || (ch.charCodeAt(0) < 128 ? ch : '?');
  return out;
}

function pdfEscape(value) {
  return winAnsi(value).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function makePdf(lines) {
  const content = lines.map((line, index) => {
    const y = 800 - index * 18;
    return `BT /F1 12 Tf 48 ${y} Td (${pdfEscape(line)}) Tj ET`;
  }).join('\n');
  const stream = `<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`;
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Count 1 /Kids [3 0 R] >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    stream,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((obj, index) => {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += `${index + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, 'latin1');
}

function list(items) {
  return `<ul class="liste">${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
}

function docs(items) {
  return `<ul class="dok">${items.map((dok) => {
    const badge = dok.status === 'Udkast' ? 'badge badge-udkast' : 'badge';
    const label = dok.fil.endsWith('.pdf') ? 'Åbn PDF' : 'Åbn';
    return `<li>
      <strong>${esc(dok.navn)}</strong>
      <span class="meta"><span class="${badge}">${esc(dok.status)}</span> Dato: ${esc(dok.dato)}</span>
      <a href="${esc(dok.fil)}">${label}</a>
    </li>`;
  }).join('')}</ul>`;
}

function section(blok) {
  return `<section class="card" id="${esc(blok.id)}">
    <h2>${esc(blok.titel)}</h2>
    ${list(blok.tekst)}
    ${docs(blok.dokumenter)}
  </section>`;
}

function pageHtml() {
  const adresse = `${sag.adresse}, ${sag.postnr} ${sag.by}, ${sag.bygning.toLowerCase()}`;
  return `<!DOCTYPE html>
<html lang="da">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#8d1d2c">
  <title>DEMO sag | ${esc(sag.adresse)} | Zenko</title>
  <link rel="icon" href="../../favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="sag.css">
</head>
<body>
  <header class="top">
    <div class="top-inner">
      <span class="mark" aria-hidden="true">Z</span>
      <div class="brand">Zenko<small>Asbestarbejde</small></div>
      <span class="demo-pill">DEMO</span>
    </div>
  </header>
  <main class="wrap">
    <p class="banner">DEMO. Ikke en rigtig sag. Siden er offentlig for alle med linket. Ingen personnavne.</p>
    <section class="noed" id="noed">
      <p class="kicker">Nød</p>
      <h1>Ring 112</h1>
      <a class="ring" href="tel:112">112</a>
      <p class="adresse">${esc(sag.adresse)}<br>${esc(sag.postnr)} ${esc(sag.by)}<br>${esc(sag.bygning)}</p>
      <ul>
        <li>Arbejde: ${esc(sag.arbejde)}</li>
        <li>Sluse og miljøvogn: ${esc(sag.sluse)}</li>
        <li>Førstehjælp ved asbest: ${esc(sag.foerstehjaelp)} <span class="tjek">${esc(sag.foerstehjaelpNote)}</span></li>
        <li>${esc(sag.faRolle)}: <a class="tel" href="tel:+4523232383">${esc(sag.telefon)}</a>. Samme nummer er firmatelefon.</li>
        <li>${esc(sag.virksomhed)}, CVR ${esc(sag.cvr)}</li>
      </ul>
    </section>
    <p class="actions noprint">
      <a class="btn" href="${esc(sag.plakatSti)}">A4-plakat med QR</a>
      <a class="btn ghost" href="sag.json">Data som JSON</a>
    </p>
    ${sag.sektioner.map(section).join('\n')}
    <section class="card">
      <h2>Skilt på pladsen</h2>
      <div class="skilt">
        <strong>${esc(sag.skilt[0])}</strong>
        <span>${esc(sag.skilt[1])}</span>
      </div>
    </section>
    <p class="fine">Adresse i denne demo: ${esc(adresse)}. Bygherre og periode: ${esc(sag.bygherre)} / ${esc(sag.periode)}. Kontrollér nødteksten mod beredskabsplanen før rigtig brug.</p>
  </main>
</body>
</html>
`;
}

function plakatHtml() {
  return `<!DOCTYPE html>
<html lang="da">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>DEMO plakat | ${esc(sag.adresse)} | Zenko</title>
  <link rel="icon" href="../../favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="sag.css">
</head>
<body class="plakat-body">
  <p class="noprint" style="text-align:center;margin:0.8rem"><a href="./">Til demosagen</a></p>
  <article class="sheet">
    <header class="sheet-top">
      <span class="mark" aria-hidden="true">Z</span>
      <div class="brand">Zenko Danmark<small>Asbestarbejde</small></div>
      <span class="demo-pill">DEMO</span>
    </header>
    <h1>ASBESTARBEJDE</h1>
    <p class="forbid">Ingen adgang for uvedkommende</p>
    <p class="adresse">${esc(sag.adresse)}, ${esc(sag.postnr)} ${esc(sag.by)}<br>${esc(sag.bygning)}</p>
    <img class="qr" src="qr.png" width="640" height="640" alt="QR-kode til demosagens dokumenter og nøddata">
    <p class="scan">Scan for sagens dokumenter og nøddata</p>
    <p class="url">${esc(sag.liveUrl)}</p>
    <a class="big112" href="tel:112">112</a>
    <p>Ring 112 ved uheld</p>
    <p class="fine">DEMO. Ikke en rigtig sag. ${esc(sag.virksomhed)}, CVR ${esc(sag.cvr)}.</p>
  </article>
</body>
</html>
`;
}

await mkdir(path.join(outDir, 'docs'), { recursive: true });
await copyFile(dataPath, path.join(outDir, 'sag.json'));

const skrevet = new Set();
for (const blok of sag.sektioner) {
  for (const dok of blok.dokumenter) {
    if (!dok.fil.startsWith('docs/') || skrevet.has(dok.fil)) continue;
    skrevet.add(dok.fil);
    const lines = [
      'DEMO',
      'Zenko Danmark ApS',
      'Pladsholder. Ikke et rigtigt sagsdokument.',
      dok.navn,
      `Status: ${dok.status}`,
      `Dato: ${dok.dato}`,
      'Ny Skolegade 13, 8723 Løsning, bygning 7',
      'Ingen personnavne. Ingen CPR.',
    ];
    await writeFile(path.join(outDir, dok.fil), makePdf(lines));
  }
}

const png = await QRCode.toBuffer(sag.liveUrl, {
  type: 'png',
  width: 800,
  margin: 2,
  errorCorrectionLevel: 'H',
  color: { dark: '#0b3a56', light: '#ffffff' },
});
const svg = await QRCode.toString(sag.liveUrl, {
  type: 'svg',
  margin: 1,
  errorCorrectionLevel: 'H',
  color: { dark: '#0b3a56', light: '#ffffff' },
});
await writeFile(path.join(outDir, 'qr.png'), png);
await writeFile(path.join(outDir, 'qr.svg'), svg);
await writeFile(path.join(outDir, 'index.html'), pageHtml());
await writeFile(path.join(outDir, 'plakat.html'), plakatHtml());
console.log('demo-sag bygget', sag.liveUrl);
