# Mike · SDU · AI in Accounting

En responsiv portfolio med forside, automatiske projektfaner, projektsider og billedgallerier. Projekter er bevidst tomme, indtil de faktiske opgaver tilføjes.

## Udgiv på Render

1. Åbn https://dashboard.render.com og vælg **New > Static Site**.
2. Forbind GitHub-repository **MikeSDU/Portfolio**, branch **main**.
3. **Build Command:** `npm run build`
4. **Publish Directory:** `dist`
5. Vælg **Deploy Static Site**. Det offentlige `https://…onrender.com`-link er afleveringslinket.

Render genudgiver automatisk efter commits, når Auto-Deploy er slået til. Alternativt kan Render oprette siden som Blueprint fra `render.yaml`.
Dokumentation: https://render.com/docs/static-sites

## Tilføj projekter uden at ændre kode

1. Åbn `/editor.html` på din hjemmeside.
2. Udfyld titel, beskrivelse, AI-værktøjer, proces, resultat og refleksion.
3. Vælg billeder og tilføj links. Tryk **Gem projekt i editoren**.
4. Tryk **Download content.json**. Editorens ændringer er kun lokale, indtil du downloader og uploader filen.
5. Åbn `public` i GitHub, vælg **Add file > Upload files**, upload den nye `content.json`, og vælg **Commit changes** på main.
6. Vent på Render-deploy. Projektets kort, fane og underside oprettes automatisk.

Editoren er offentlig, men kan ikke skrive til GitHub eller ændre det offentlige indhold. Kun en person med skriveadgang til repositoryet kan offentliggøre ændringer. Den kræver ingen adgangskoder eller API-nøgler. Download før fanen lukkes. Importér en tidligere downloadet JSON for at arbejde videre på en lokal kladde.

Du kan også redigere `public/content.json` direkte. Billeder kan lægges i `public/images/` og refereres som `images/filnavn.jpg`. Projekt-id skal være unikt og bør ikke ændres, da det bruges i projektets link.

## Lokal forhåndsvisning

Kræver Node.js. Ingen eksterne pakker nødvendige.

```sh
npm start
```

Åbn http://127.0.0.1:4173. Byg med `npm run build`. Kun `public/` kopieres til `dist/`; dokumentation og udviklingsfiler bliver ikke offentliggjort.
