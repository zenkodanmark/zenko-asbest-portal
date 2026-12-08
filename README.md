# Asbestportal for Zenko Danmark ApS

Arbejdsudkast til kvalitetsledelsessystem (KLS) for asbestarbejde. Portalen samler virksomhedsdata, de åbne gule felter fra KLS version 0.3, sager, dokumentlinks og en skrivebeskyttet oversigt til kontrolinstansen.

Virksomhed: Zenko Danmark ApS, CVR 42285757.
Kontrolinstans: Byggeriets Kvalitetskontrol A/S.

Planlagt adresse: https://zenkodanmark.github.io/zenko-asbest-portal/

## Hvad siden kan

- Overblik over KLS-status, åbne felter og kommende opgaver.
- Virksomhed og organisation, som de står i KLS version 0.3 af 8.12.2026.
- Formularer til de 28 gule felter i afsnit 3.1.
- Sager med anmeldelse til Arbejdstilsynet, affald, tjeklister, tilsyn, slutevaluering og frigivelse.
- Dokumentbibliotek for kvalitetshåndbogen og bilag 01 til 11, 08A og 08B. Delingslinks fra OneDrive indsættes af Zenko.
- Skrivebeskyttet visning til kontrolinstansen, egnet til print.

## Data

Alt, du udfylder, gemmes i browserens localStorage på den computer, du bruger. Der er ingen server og ingen konto. En anden computer, en anden browser eller kontrolinstansen ser ikke dataene, før de importeres.

- Eksporter JSON, når data skal gemmes, sendes videre eller lægges ind i KLS v4.
- Importer JSON for at hente en tidligere eksport ind i browseren.
- Eksporter CSV med de gule felter eller sagsoversigten.

Tag en eksport, før du rydder browserdata.

## Adgang

Første gang portalen åbnes i en browser, vælger du selv et kodeord. Det gemmes som hash i browserens localStorage, ikke i repoet og ikke på en server. Næste besøg i samme browser kræver kodeordet.

Glemt kodeord / nulstil fjerner kun kodeordet, efter du har bekræftet det. KLS-data, sager og dokumentlinks bliver liggende, og du kan vælge et nyt kodeord.

Det er et udkast, ikke rigtig sikkerhed. GitHub Pages er offentligt. Enhver kan læse sidens kode. Del kun eksportfiler med dem, der skal se dokumentationen.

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

Kvalitetshåndbogen ligger som `docs/KLS-Zenko-Danmark-asbest-v3.pdf` og følger med i bygget.

## Begrænsninger

- Udkast. KLS version 0.3 er ikke godkendt af ledelsen eller kontrolinstansen.
- Kodeordet er ikke rigtig sikkerhed.
- Data ligger kun i browseren, indtil de eksporteres.
- Portalen følger den vedhæftede KLS. Affaldsreglerne er i håndbogen markeret som ikke kontrolleret kilde.
- Dokumentfiler ud over kvalitetshåndbogen ligger i Zenkos OneDrive. Her er der kun plads til links.
- Offentlige sagssider kan læses af alle med linket. Demosagen må ikke forveksles med en rigtig sag.
