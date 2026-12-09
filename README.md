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

