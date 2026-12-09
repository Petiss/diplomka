# Diplomka: AR Ostrov – pracovní prostor

Osobní aplikace k diplomové práci o rozšířené realitě (AR) s modelem Ostrovského kláštera
(Univerzita Karlova, PřF, KAGIK). Obsahuje literaturu s výcucy a citacemi, studijní souhrny,
plán úkolů po fázích, deník, otázky pro vedoucího, slovníček a geoinformatické nástroje
(drift a rozestup stanovišť při procházce, chyba registrace z dálky, převod souřadnic
S-JTSK ↔ WGS84 ↔ ENU, plánovač stanovišť a trasy na mapě, rozpočet 3D modelu,
výběr technologie, generátor QR kódů).

Verze 1.1, rešerše je aktuální k 8. 12. 2026. Hlavní scénář: procházka klášterem
v měřítku 1:1 přímo na ostrově. Co se změnilo, najdeš v aplikaci v Nastavení → Co je nového.

**Aktualizace z verze 1.0:** nahraď jen soubor `index.html` (při vlastním hostingu
i `sw.js`). Tvoje data zůstanou, protože jsou v prohlížeči, ne v souboru. Pro jistotu
si předtím exportuj zálohu.

## Spuštění na vlastním počítači (doporučeno)

1. Rozbal složku kamkoli (např. `Dokumenty/diplomka`).
2. Dvojklikem otevři `index.html` v Chrome, Edge nebo Firefoxu.
3. Hotovo. Bez instalace i bez serveru.

Data (zaškrtnuté úkoly, poznámky, deník, stanoviště…) se ukládají do **localStorage
tohoto prohlížeče**. Proto:

- Soubor otevírej pořád ve stejném prohlížeči a ze stejného místa. Některé prohlížeče
  vážou data na umístění souboru, takže po přesunu souboru je načti ze zálohy.
- **Pravidelně exportuj zálohu**: Nastavení a záloha → Exportovat zálohu (JSON).
  Na jiném zařízení ji načteš přes Importovat zálohu.
- Anonymní okno ani smazání dat prohlížeče data nepřežijí.

## Bez internetu

Všechno kromě tří nástrojů funguje offline. Mapa, převod souřadnic a QR kódy si
při prvním otevření stahují knihovny (Leaflet 1.9.4, proj4 2.9.0, qrcode-generator 1.4.4
z cdn.jsdelivr.net) a mapové dlaždice (OpenStreetMap, ortofoto ČÚZK).

## Volitelně: vlastní hosting

Hosting není potřeba. Hodí se, pokud chceš aplikaci otevírat z více zařízení nebo
ji nainstalovat jako „aplikaci“ (PWA) s ikonou, která funguje i offline.

**GitHub Pages (zdarma)**

1. Na GitHubu založ repozitář (třeba privátní s Pages, nebo veřejný).
2. Nahraj do něj všechny soubory z této složky.
3. Settings → Pages → Deploy from a branch → `main` / root → Save.
4. Za minutu poběží na `https://<uživatel>.github.io/<repozitář>/`.

**Netlify Drop:** otevři app.netlify.com/drop a přetáhni tam celou složku.

**Lokální server:** ve složce spusť `python -m http.server 8000` a otevři
`http://localhost:8000`. V Chrome nebo Edge pak v adresním řádku zvol Nainstalovat aplikaci.

Pozor: localStorage je vázaný na adresu. Data z lokálního souboru se na webovou
adresu samy nepřenesou, použij export a import zálohy.

## Úprava obsahu

Veškerý obsah je v `index.html` v sekci `window.DP_DATA` (první `<script>`):

- `lit` – literatura (id, kategorie, priorita A/B/C, typ, autoři, výcuc `sum`, důvod `why`, DOI/URL),
- `phases` – fáze a úkoly plánu,
- `topics` – studijní souhrny (HTML),
- `glossary`, `questions`, `findings`, `decision` – slovníček, otázky, zjištění, výběr technologie.

Vlastní zdroje, úkoly a otázky můžeš přidávat i přímo v aplikaci. Ukládají se zvlášť,
takže úprava `DP_DATA` je nepřepíše (neměň jen `id` existujících položek).

## Soubory

- `index.html` – celá aplikace (HTML, CSS, JavaScript a data v jednom souboru)
- `manifest.json`, `sw.js`, `icon.svg` – jen pro instalaci jako PWA při hostingu přes http(s)

## Poznámka k AI

Rešerši, souhrny i aplikaci připravila AI (Claude) podle dohledaných zdrojů. Fakta ověř
v originálech, cituj originální zdroje a použití AI uveď podle Opatření děkana PřF UK
č. 13/2023.
