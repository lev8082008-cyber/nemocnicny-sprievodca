# Nemocničný sprievodca

Prototyp webovej aplikácie na orientáciu pacienta počas návštevy nemocnice.
Projekt „Orientácia pacienta počas návštevy nemocnice“, predmet Používateľské rozhrania a používateľský zážitok (TUKE FEI), 3. odovzdávka.

Technológie: React 18, Vite, HTML, CSS. Bez backendu, s simulovanými lokálnymi dátami.

## Inštalácia a spustenie

Požiadavky: Node.js 20 alebo novší a npm.

```bash
git clone <URL repozitára>
cd nemocnicny-sprievodca
npm install
npm run dev
```

Aplikácia beží na http://localhost:5173/.

Ďalšie príkazy:

```bash
npm run build     # produkčný build do adresára dist/
npm run preview   # spustenie produkčného buildu
npm test          # testy logiky trasy a oboch scenárov
```

## Videoprezentácia

<DOPLNIŤ: verejný (Unlisted) odkaz na YouTube, max. 3 minúty>

Video ukazuje hlavný scenár, problémový scenár a responzivitu.

## Implementované scenáre

Obrazovky zodpovedajú FigJam prototypu: Úvod, Vyhľadávanie, Detail cieľa, Navigácia (kroky), Ste na mieste, Nesprávne poschodie.

**Hlavný scenár (PP01): nájdenie ambulancie.**
Používateľ vyhľadá RTG, otvorí detail cieľa (Budova A, 2. poschodie, miestnosť 215), spustí navigáciu a prejde 4 krokmi s orientačnou šípkou. Posledný krok vedie na obrazovku „Ste na mieste!“.

**Problémový scenár (PP02): nesprávne poschodie.**
V kroku s výťahom používateľ stlačí „Nie som na správnom poschodí“ a vyberie, na ktorom poschodí je.
- Ak vyberie cieľové poschodie, navigácia pokračuje ďalším krokom.
- Ak vyberie iné poschodie, zobrazí sa „Nesprávne poschodie“ s upozornením, smerovou šípkou a pokynom vrátiť sa výťahom. Tlačidlo „Prepočítať trasu“ vráti používateľa ku kroku s výťahom a následne k cieľu.

Karty „Mapa nemocnice“ a „Pomoc pri orientácii“ z úvodnej obrazovky sú v prototype vypnuté a nie sú súčasťou implementovaných scenárov.

## Štruktúra kódu

```
src/
  components/   Button, Alert, Arrow, FloorBadge, FloorPicker, PageHero, SiteHeader
  pages/        Intro, Search, Detail, StepPage, Wrong, Arrived
  state/        reducer s celým stavom aplikácie (obrazovka, cieľ, kroky, poschodie)
  lib/          zostavenie krokov trasy, vyhľadávanie, testy
  data/         simulované dáta nemocnice (poschodia, oddelenia, kroky)
  styles/       tokens.css (dizajnový systém), base.css, components.css
```

Trasy sú riadené dátami: nové oddelenie sa pridá do `src/data/hospital.js` bez zmeny kódu komponentov. Logika (`lib/`, `state/`) je oddelená od zobrazenia a pokrytá testami.

## Dizajnový systém a prístupnosť

- Farby, typografia a rozostupy sú definované ako premenné v `tokens.css` a všetky komponenty ich používajú rovnako (tlačidlá, karty, upozornenie, výber poschodia).
- Písmo Atkinson Hyperlegible zvolené pre čitateľnosť, s bezpečnými záložnými písmami.
- Sémantické HTML, `lang="sk"`, odkaz „Preskočiť na obsah“, jeden `h1` na obrazovku.
- Plné ovládanie klávesnicou, viditeľný fokus, cieľové plochy najmenej 48 px.
- Po zmene obrazovky alebo kroku sa fokus presunie na nadpis. Upozornenie na nesprávne poschodie má `role="alert"`.
- Stav sa nikdy nenesie len farbou (`aria-pressed`, `aria-current`, texty).
- Responzívne rozloženie pre mobil, tablet a desktop. Rešpektuje `prefers-reduced-motion`.

## Reflexia

**Výsledok a najdôležitejšie zmeny oproti digitálnemu prototypu.**
Implementovaný prototyp zachováva toky z FigJam prototypu: vyhľadanie cieľa, detail, štyri kroky navigácie, dokončenie a obrazovku nesprávneho poschodia. Najdôležitejšie zmeny:
- Pri nesprávnom poschodí aplikácia už nepredpokladá, na ktorom poschodí používateľ je. Používateľ ho vyberie sám a trasa sa prepočíta podľa jeho odpovede.
- Vyhľadávanie funguje naozaj: ignoruje diakritiku a hľadá aj podľa kľúčových slov (napr. „srdce“, „röntgen“). Prototyp obsahuje štyri ciele, nie len RTG.
- Trasy sú generované z dát, cieľ na prízemí nemá krok s výťahom.
- Pribudla prístupnosť: správa fokusu, ovládanie klávesnicou, `aria-*` atribúty, kontrasty a responzivita.
- Smerová šípka v poslednom kroku sa zhoduje s textom („naľavo“ znamená šípka vľavo).

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne.**
V digitálnom prototype obrazovka „Nesprávne poschodie“ pevne uvádzala, že používateľ je na 3. poschodí. V reálnej aplikácii nevieme, kde sa používateľ nachádza, preto by takéto tvrdenie mohlo byť zavádzajúce. Riešením je explicitný výber skutočného poschodia.

**Ktorý problém zostal nevyriešený.**
- Poloha používateľa sa zadáva ručne, aplikácia ju nezisťuje (vnútorná navigácia v budove nie je k dispozícii).
- Trasy a vzdialenosti sú simulované a nezodpovedajú reálnemu rozloženiu nemocnice.
- Karty „Mapa nemocnice“ a „Pomoc pri orientácii“ nie sú implementované.
- Implementovaný prototyp nebol testovaný s používateľmi.

**Čo by som testoval alebo zmenil v ďalšej iterácii.**
- Otestovať s pacientmi (najmä staršími) zrozumiteľnosť textov krokov a hľadanie čísla poschodia pri výťahoch.
- Zmerať, či si používatelia všimnú tlačidlo „Nie som na správnom poschodí“ a ako rýchlo sa po chybe vrátia na trasu.
- Pridať možnosť vrátiť sa o krok späť a zobraziť celý zoznam krokov.
- Doplniť mapu poschodia a skutočné údaje z nemocnice.

## Deklarácia použitia generatívnej AI

Podľa pravidiel predmetu (https://kurzy.kpi.fei.tuke.sk/ux/ai.html):

- **Nástroj:** Claude (Anthropic).
- **Na čo bol použitý:** návrh a generovanie zdrojového kódu React prototypu (komponenty, stav aplikácie, štýly, testy) podľa zadania a FigJam prototypu, a návrh textu tohto README.
- **Vlastná práca autora:** FigJam prototyp a scenáre (vstup pre implementáciu), zadanie požiadaviek, spustenie a overenie prototypu, úprava dát a textov, videoprezentácia a finálna kontrola reflexie.
- Figma Make: <DOPLNIŤ: použité / nepoužité>

## Nepovinné podklady

Prehľad zmien oproti digitálnemu prototypu:

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| ---------------------- | -------------- | ----------------- | ------------- |
| Obrazovka nesprávneho poschodia predpokladala konkrétne poschodie | Pridaný výber skutočného poschodia a prepočet trasy | Analýza digitálneho prototypu | Overené testom a ručne |
| Vyhľadávanie nebolo funkčné | Hľadanie bez diakritiky a podľa kľúčových slov | Analýza digitálneho prototypu | Overené testom |
| Smer šípky v poslednom kroku nezodpovedal textu | Šípka vľavo pri texte „naľavo“ | Kontrola konzistentnosti | Overené ručne |
| Chýbala správa fokusu a ARIA | Presun fokusu na nadpis, `role="alert"`, `aria-pressed`, `aria-current` | Požiadavka na prístupnosť | Overené ručne |

Odkaz na FigJam: <https://www.figma.com/design/ltJjyGvPrNbqZ5WPvtCIAi/UX-Levchenko-Illia---Prototyp?t=MszHgOnBYeFGQvQ0-1>
