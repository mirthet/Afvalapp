# Mijn leefstijl — PWA 3.1

## Lokaal testen
Pak de ZIP uit. Open de map in VS Code en start Live Server, of gebruik `python -m http.server 8000` vanuit deze map. Open http://localhost:8000. Open index.html niet rechtstreeks als je PWA-installatie/offline wilt testen.

## GitHub Pages
1. Maak een repository, bijvoorbeeld `mijn-leefstijl`. Voor gratis GitHub Pages is een publieke repository de gebruikelijke optie. Upload uitsluitend de appbestanden, nooit je JSON-back-up met persoonlijke gegevens.
2. Upload alle bestanden en de map `icons` uit deze ZIP in de root van de repository (index.html moet direct in de root staan). Commit naar `main`.
3. Ga naar Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
4. Open de door Pages getoonde HTTPS-link.
5. Op iPhone: open die link in Safari, Deel → Zet op beginscherm → Voeg toe (schakel Open als webapp in indien getoond).

## Bestaande gegevens
Exporteer in versie 3 via Instellingen een JSON-back-up, importeer deze via Instellingen in de PWA op het apparaat waarop je de app gaat gebruiken. De opslag is lokaal per browser/app en origin; er is geen automatische synchronisatie. Open de app minimaal één keer online voor offline gebruik. Maak regelmatig een back-up.

## Onderhoud
`index.html`: pagina's en structuur. `style.css`: vormgeving. `app.js`: dagboek en logica. `recipes.js`: standaardrecepten. `pwa.js`: installatie en status. `manifest.webmanifest`: app-instellingen en iconen. `service-worker.js`: offline cache; verhoog VERSION na iedere wijziging van de appbestanden, zodat een nieuwe cache wordt geïnstalleerd. Sluit na updates alle appvensters en open opnieuw.
