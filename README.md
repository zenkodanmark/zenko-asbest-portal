# Asbestportal for Zenko Danmark ApS

Kvalitetsledelsessystem (KLS) for asbestarbejde. Portalen samler virksomhedsdata, stamdata, sager, dokumenter og en skrivebeskyttet oversigt til kontrolinstansen.

Virksomhed: Zenko Danmark ApS, CVR 42285757, Aabenraavej 161, 6400 Sønderborg.
KLS er gældende fra 11.12.2026.
Kontrolinstans: Byggeriets Kvalitetskontrol A/S. Certificeringsaftalen er indgået 11.12.2026.

Adresse: https://zenkodanmark.github.io/zenko-asbest-portal/

## Hvad siden kan

- Overblik over KLS, sager og kommende opgaver.
- Virksomhed, organisation, udstyr, kompetencer og opbevaringstider, som de står i KLS.
- Kompetencelisten under Virksomhed kan ajourføres i browseren.
- Sager med anmeldelse til Arbejdstilsynet, affald, tjeklister, tilsyn, slutevaluering og frigivelse.
- Dokumentbibliotek for KLS og bilag 01 til 11, herunder 08A og 08B. Håndbogen kan ses som PDF og hentes som Word-fil.
- Skrivebeskyttet visning til kontrolinstansen, egnet til print.
- Offentlig demosag med QR-kode og nødboks.

## Data

Alt, du udfylder, gemmes i browserens localStorage på den computer, du bruger. Der er ingen server og ingen konto. En anden computer, en anden browser eller kontrolinstansen ser ikke dataene, før de importeres.

- Eksporter JSON, når data skal gemmes eller sendes videre.
- Importer JSON for at hente en tidligere eksport ind i browseren.
- Eksporter CSV med stamdata eller sagsoversigten.

Tag en eksport, før du rydder browserdata. En ældre eksport fra før 11.12.2026 bliver ved import ført over på de gældende stamdata. Sager og dokumentlinks beholdes.

## Adgang

Første gang portalen åbnes i en browser, vælger du selv et kodeord. Det gemmes som hash i browserens localStorage, ikke i repoet og ikke på en server. Næste besøg i samme browser kræver kodeordet.

Glemt kodeord / nulstil fjerner kun kodeordet, efter du har bekræftet det. KLS-data, sager og dokumentlinks bliver liggende, og du kan vælge et nyt kodeord.

Kodeordet er ikke rigtig sikkerhed. GitHub Pages er offentligt. Enhver kan læse sidens kode. Del kun eksportfiler med dem, der skal se dokumentationen.

Skriv ikke CPR-nummer eller helbredsoplysninger i portalen. Asbestprotokol og helbredsoplysninger holdes adskilt fra KLS.

## Offentlige sagssider

Sider under `sag/` er offentlige for alle, der har linket. De har ingen kodeord, fordi en QR-kode skal kunne åbnes af redning og kontrol. Læg kun data der, som tåler at være offentlige. Ingen CPR, ingen personnavne og ingen kodeord.

Demosagen ligger i `data/demo-ny-skolegade.json` og vises på `sag/demo-ny-skolegade/`. Plakaten med QR ligger på `sag/demo-ny-skolegade/plakat.html`. Den er mærket DEMO og er ikke en rigtig sag.

## Lokal kørsel

Kræver Node.js 20 eller nyere.

```bash
npm ci
npm run dev
```

Byg:

```bash
npm test
npm run build
npm run preview
```

## Udgivelse

GitHub Actions bygger siden og lægger den på GitHub Pages fra `main`. Workflowet ligger i `.github/workflows/pages.yml`.

KLS ligger som `docs/KLS-Zenko-Danmark-asbest.pdf` og `docs/KLS-Zenko-Danmark-asbest.docx` og følger med i bygget. Den tidligere adresse `docs/KLS-Zenko-Danmark-asbest-v3.pdf` peger på samme PDF, så gamle links stadig åbner håndbogen.

## Begrænsninger

- Kodeordet er ikke rigtig sikkerhed.
- Data ligger kun i browseren, indtil de eksporteres.
- Bilag ud over selve håndbogen kan ligge som delingslink. Skemaerne udfyldes på sagerne i portalen.
- Offentlige sagssider kan læses af alle med linket. Demosagen må ikke forveksles med en rigtig sag.
