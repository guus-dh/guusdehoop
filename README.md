# Website Guus

Deze map bevat de website van Guus. De site wordt gebouwd met
[Eleventy](https://www.11ty.dev/): je past tekstbestanden aan, en Eleventy maakt
daar automatisch de website van.

Alles in deze handleiding kun je doen op **github.com**, in je browser. Je hoeft
niets te installeren.

De site staat online op **https://guus-dh.github.io/guusdehoop/**. Na elke wijziging
bouwt GitHub de site automatisch opnieuw; binnen een paar minuten staat je
wijziging online.

---

## Inhoud

1. [Waar staat wat?](#1-waar-staat-wat)
2. [Een bestand aanpassen op GitHub](#2-een-bestand-aanpassen-op-github)
3. [Een project toevoegen](#3-een-project-toevoegen)
4. [Een project verbergen of verwijderen](#4-een-project-verbergen-of-verwijderen)
5. [De volgorde veranderen](#5-de-volgorde-veranderen)
6. [Foto's toevoegen](#6-fotos-toevoegen)
7. [Een fotocarrousel maken](#7-een-fotocarrousel-maken)
8. [Een categorie toevoegen of aanpassen](#8-een-categorie-toevoegen-of-aanpassen)
9. [De contacttekst aanpassen](#9-de-contacttekst-aanpassen)
10. [Schrijfregels: zo voorkom je fouten](#10-schrijfregels-zo-voorkom-je-fouten)
11. [Er gaat iets mis: foutmeldingen](#11-er-gaat-iets-mis-foutmeldingen)
12. [Werken op je eigen computer: opslaan en publiceren](#12-werken-op-je-eigen-computer-opslaan-en-publiceren)
13. [Werken met een AI-assistent](#13-werken-met-een-ai-assistent)
14. [Een project toevoegen met Claude (gratis)](#14-een-project-toevoegen-met-claude-gratis)

---

## 1. Waar staat wat?

Je hebt alleen deze bestanden en mappen nodig:

| Wat | Waar |
|---|---|
| Alle projecten, één bestand per project | `src/projects/` |
| De volgorde van de projecten op de site | `src/_data/projectOrder.json` |
| De categorieën en hun kleuren (ontwerp, onderzoek, …) | `src/_data/projectCategories.json` |
| De tekst van het contactpaneel | `src/contact.md` |
| Voorbeelden om te kopiëren (staan niet op de site) | `voorbeelden/` |
| Foto's | `src/assets/img/` |

Al het andere (de opmaak en de werking van de site) hoef je niet aan te raken.

---

## 2. Een bestand aanpassen op GitHub

1. Ga naar het bestand, bijvoorbeeld `src/projects/waterkabinet.md`.
2. Klik rechtsboven op het **potloodje** (*Edit this file*).
3. Pas de tekst aan.
4. Klik rechtsboven op de groene knop **Commit changes…**.
5. Schrijf bij *Commit message* kort wat je hebt gedaan, bijvoorbeeld
   `Tekst waterkabinet aangepast`.
6. Laat *Commit directly to the main branch* aangevinkt en klik op **Commit changes**.

Klaar. GitHub bouwt de site nu opnieuw. Of dat gelukt is, zie je bij je wijziging
(bijvoorbeeld op de voorpagina van de repository of in het tabblad **Actions**):

- 🟡 gele stip: bezig, wacht een paar minuten
- ✅ groen vinkje: gelukt, je wijziging staat online
- ❌ rood kruisje: er ging iets mis, zie [11. Er gaat iets mis](#11-er-gaat-iets-mis-foutmeldingen)

Zie je je wijziging na het groene vinkje nog niet? Ververs de pagina zonder
bewaarde versie: **Cmd + Shift + R** (Mac) of **Ctrl + Shift + R** (Windows).

---

## 3. Een project toevoegen

Een project toevoegen gaat in drie stappen: **foto's uploaden**, **projectbestand
maken** en **project in de volgorde zetten**.

### Stap 1: kies een naam

Bedenk een korte naam voor het bestand. Deze naam gebruik je op drie plekken, dus
schrijf hem op. Regels:

- alleen kleine letters, cijfers en streepjes (`-`)
- geen spaties, geen accenten, geen leestekens

| Titel van het project | Goede bestandsnaam |
|---|---|
| Het Waterkabinet | `waterkabinet` |
| Sara's mysteries | `saras-mysteries` |
| (t)huis | `t-huis` |

De naam komt ook in de link naar het project: `…/#waterkabinet`.

### Stap 2: upload de foto's

Zie [6. Foto's toevoegen](#6-fotos-toevoegen).

### Stap 3: maak het projectbestand

> **Tip:** in de map `voorbeelden/` staan drie kant-en-klare voorbeelden die je kunt
> kopiëren. Ze staan niet op de site.
>
> | Bestand | Soort project |
> |---|---|
> | `1-alleen-tekst.md` | alleen tekst, geen carrousel |
> | `2-carrousel-vaste-tekst.md` | foto's in een carrousel, de tekst blijft staan |
> | `3-carrousel-wisselende-tekst.md` | foto's in een carrousel, de tekst wisselt mee met de foto |
>
> Open het voorbeeld, klik rechtsboven op het **kopieer-icoon** (*Copy raw file*) en plak
> de inhoud in je nieuwe bestand.

1. Ga naar de map `src/projects/`.
2. Klik op **Add file** → **Create new file**.
3. Typ als naam de bestandsnaam met `.md` erachter, bijvoorbeeld `waterkabinet.md`.
4. Plak dit voorbeeld en vul het in:

```markdown
---
title: "waterkabinet"
categories: [onderzoek, ontwerp]
cover: projects/waterkabinet/cover.jpg
coverPosition: center
---
Hier komt de tekst over het project.

Een witregel begint een nieuwe alinea.
```

5. Klik op **Commit changes…** (zie [stap 2](#2-een-bestand-aanpassen-op-github)).

Wat betekent wat:

| Regel | Betekenis |
|---|---|
| `title:` | De titel zoals die op de site staat. Zet hem tussen `"aanhalingstekens"`. |
| `categories:` | Eén of meer categorieën tussen `[ ]`, gescheiden door komma's. Kies uit: `ontwerp`, `onderzoek`, `podcast`, `film` (of een categorie die je zelf hebt [toegevoegd](#8-een-categorie-toevoegen-of-aanpassen)). |
| `cover:` | De achtergrondfoto van het paneel. Het pad begint ná `src/assets/img/`. Mag je weglaten: dan krijgt het paneel een grijze achtergrond. |
| `coverPosition:` | Welk deel van de achtergrondfoto zichtbaar blijft als het paneel smal is. Zie hieronder. Mag je weglaten. |
| `lang:` | Alleen nodig als de tekst **niet** Nederlands is, bijvoorbeeld `lang: en` voor Engels. Zo leest een schermlezer de tekst goed voor. |
| `slides:` | Een fotocarrousel. Zie [7. Een fotocarrousel maken](#7-een-fotocarrousel-maken). |

**`coverPosition` kiezen.** Een gesloten paneel is een smalle strook, dus je ziet
maar een klein stuk van de foto. Met `coverPosition` kies je welk stuk:

| Waarde | Zichtbaar deel |
|---|---|
| `center` | het midden (standaard) |
| `left` / `right` | de linker- / rechterkant |
| `30% center` | iets links van het midden |
| `70% 20%` | rechts van het midden, bovenin |

Het eerste getal is links ↔ rechts (0% is helemaal links, 100% helemaal rechts),
het tweede is boven ↔ onder.

**Tekst opmaken.** Onder de tweede `---` schrijf je gewone tekst. Een paar handige
dingen:

| Je typt | Je krijgt |
|---|---|
| een lege regel tussen twee stukken tekst | een nieuwe alinea |
| `*schuin*` | *schuin* |
| `**vet**` | **vet** |
| `[De Balie](https://debalie.nl)` | een link: [De Balie](https://debalie.nl) |

### Stap 4: zet het project in de volgorde

Een nieuw project is pas zichtbaar als het in de volgorde staat. Zie
[5. De volgorde veranderen](#5-de-volgorde-veranderen) en voeg de naam toe op de plek waar
het project moet komen.

---

## 4. Een project verbergen of verwijderen

**Verbergen (aanrader):** haal de naam weg uit `src/_data/projectOrder.json`
(zie [5](#5-de-volgorde-veranderen)). Het bestand blijft bewaard, dus je kunt het project later
gewoon weer terugzetten.

**Echt verwijderen:**

1. Haal de naam weg uit `src/_data/projectOrder.json`.
2. Ga naar het projectbestand in `src/projects/`, klik op de **drie puntjes** (`…`)
   rechtsboven en kies **Delete file**. Klik op **Commit changes…**.
3. Verwijder eventueel ook de map met foto's in `src/assets/img/projects/`.

> Doe stap 1 altijd eerst. Staat een naam nog in de volgorde terwijl het bestand
> weg is, dan geeft de site een foutmelding.

---

## 5. De volgorde veranderen

Open `src/_data/projectOrder.json`. Het ziet er zo uit:

```json
[
  "ergens",
  "meer-vis-dan-mens",
  "mijn-imaginaire-vriendin",
  "waterkabinet"
]
```

- Elke regel is één project: de bestandsnaam zonder `.md`, tussen `"aanhalingstekens"`.
- De volgorde in deze lijst is de volgorde op de site, van links naar rechts
  (op mobiel van boven naar beneden).
- Het contactpaneel staat altijd vooraan en hoort niet in deze lijst.

**Let goed op de komma's:**

- Achter elke regel staat een komma, **behalve achter de laatste**.
- Verplaats je de laatste regel naar boven? Zet er dan een komma achter, en haal
  de komma weg bij de regel die nu onderaan staat.

```json
[
  "waterkabinet",
  "ergens",
  "meer-vis-dan-mens"
]
```

---

## 6. Foto's toevoegen

Zet de foto's van een project in een eigen map:
`src/assets/img/projects/<bestandsnaam>/`, bijvoorbeeld
`src/assets/img/projects/waterkabinet/`.

**Uploaden:**

1. Maak op je computer een map met de bestandsnaam van het project
   (bijvoorbeeld `waterkabinet`) en zet de foto's erin.
2. Ga op GitHub naar de map `src/assets/img/projects/`.
   (Bestaat die nog niet? Ga dan naar `src/assets/img/`.)
3. Klik op **Add file** → **Upload files**.
4. Sleep de **hele map** van je computer naar het uploadvak. GitHub neemt de map mee.
   (Zat je in `src/assets/img/`? Zet dan eerst een map `projects` op je computer
   om je projectmap heen en sleep die.)
5. Klik op **Commit changes**.

**Daarna gebruik je de foto** in het projectbestand met het pad vanaf
`src/assets/img/`, dus zonder dat begin:

```yaml
cover: projects/waterkabinet/cover.jpg
```

**Tips voor foto's:**

- Gebruik `.jpg` voor foto's. `.png` kan ook, maar is vaak veel groter.
- Een breedte van ongeveer 2000 pixels is ruim genoeg. De site maakt zelf
  kleinere versies voor telefoons.
- Gebruik in bestandsnamen geen spaties: `waterkabinet-maquette.jpg`, niet
  `Waterkabinet maquette.JPG`.
- Hoofdletters tellen mee: `Cover.jpg` is iets anders dan `cover.jpg`.

> De foto's op de site staan nu nog willekeurig verdeeld over de projecten. Ze staan
> in `src/assets/img/projects/`. Zet per project de juiste foto bij `cover:` en
> `slides:`, en controleer de `alt:`-beschrijvingen: dat zijn nog concepten.

---

## 7. Een fotocarrousel maken

Wil je meerdere foto's in een project laten zien, zet ze dan onder `slides:` in
het projectbestand. Elke foto begint met een streepje.

```markdown
---
title: "waterkabinet"
categories: [onderzoek, ontwerp]
cover: projects/waterkabinet/cover.jpg
slides:
  - image: projects/waterkabinet/maquette.jpg
    alt: Maquette van het waterkabinet op een houten tafel
  - image: projects/waterkabinet/tentoonstelling.jpg
    alt: Bezoekers bij het waterkabinet in de tentoonstellingsruimte
---
Tekst over het project.
```

- **`image:`** het pad naar de foto (zie [6](#6-fotos-toevoegen)).
- **`alt:`** verplicht. Beschrijf in één zin wat er op de foto te zien is. Mensen
  die slecht of niet zien, horen deze tekst voorgelezen.
- De carrousel past zich automatisch aan staande, liggende en vierkante foto's aan.

**Een eigen titel en tekst per foto.** Wil je bij elke foto een eigen bijschrift
(zoals bij *ergens*), voeg dan `title:` en `text:` toe:

```yaml
slides:
  - image: projects/ergens/lievelingsboom.jpg
    alt: Een oude eik in een weiland
    title: "mijn lievelingsboom"
    text: |
      Tekst bij deze foto.

      Een tweede alinea mag ook.
  - image: projects/ergens/onderwereld.jpg
    alt: Een donkere tunnel met licht aan het eind
    title: "de onderwereld"
    text: |
      Tekst bij deze foto.
```

Let op het **inspringen**: `alt:`, `title:` en `text:` staan precies onder `image:`,
en de tekst onder `text: |` springt nog twee spaties verder in. Gebruik spaties,
geen tabs.

---

## 8. Een categorie toevoegen of aanpassen

Open `src/_data/projectCategories.json`:

```json
[
  { "slug": "ontwerp", "label": "ontwerp", "color": "#ff6a3d" },
  { "slug": "onderzoek", "label": "onderzoek", "color": "#3cc8ff" },
  { "slug": "podcast", "label": "podcast", "color": "#ffd23f" },
  { "slug": "film", "label": "film", "color": "#ff4fa3" }
]
```

| Veld | Betekenis |
|---|---|
| `slug` | De naam die je in projecten gebruikt bij `categories:`. Kleine letters, geen spaties. |
| `label` | De tekst die op de site staat (filterknop en paneel). |
| `color` | De kleur van de stip en de filterknop, als kleurcode. Een kleurcode vind je bijvoorbeeld door in Google te zoeken op *color picker*. |

**Toevoegen:** kopieer een regel, plak hem onderaan en pas hem aan. Zet een komma
achter de regel die erboven staat (de laatste regel heeft geen komma).

**Volgorde:** de volgorde van deze lijst is de volgorde van de filterknoppen.

**Let op:** zet een nieuwe of hernoemde categorie ook in `voor-claude.md` (onder
*Categorieën*), anders kent Claude die niet.

> Verander je een `slug`, pas hem dan ook aan in alle projecten die hem gebruiken.
> Anders geeft de site een foutmelding die precies zegt welk project het is.

---

## 9. De contacttekst aanpassen

Open `src/contact.md`. Onder de tweede `---` staat de tekst van het contactpaneel.
Pas die aan zoals bij een project. Bovenaan kun je ook de achtergrondfoto
(`cover:`) en de uitsnede (`coverPosition:`) veranderen.

Een regel eindigt met `<br>` als de volgende regel er direct onder moet komen, zonder
witregel (zoals bij naam, functie en e-mailadres).

---

## 10. Schrijfregels: zo voorkom je fouten

De meeste fouten zijn een vergeten teken. Controleer deze punten voordat je opslaat.

**In een projectbestand (het deel tussen de twee `---`):**

- Na de dubbele punt komt altijd een spatie: `title: "waterkabinet"`.
- Zet titels tussen `"aanhalingstekens"`, zeker als er een `:`, `#`, `?` of `'` in staat.
  Staat er zelf een `"` in de titel? Schrijf dan `\"`.
- Categorieën tussen `[ ]` met komma's ertussen: `[onderzoek, ontwerp]`.
- Inspringen met spaties, nooit met tabs.
- De bovenste `---` moet de allereerste regel van het bestand zijn.

**In een `.json`-bestand (volgorde en categorieën):**

- Tekst altijd tussen dubbele aanhalingstekens: `"ergens"`, niet `'ergens'` of `ergens`.
- Komma tussen de regels, maar **niet** na de laatste.
- Laat de `[` aan het begin en de `]` aan het eind staan.

---

## 11. Er gaat iets mis: foutmeldingen

Als de site niet gebouwd kan worden, blijft de oude versie gewoon online. Er gaat
dus niets kapot. Je ziet wel een rood kruisje (❌) bij je laatste wijziging.

**Zo vind je de foutmelding:**

1. Klik bovenaan de pagina op het tabblad **Actions**.
2. Klik op de bovenste regel met het rode kruisje.
3. Klik links op **build** en open de stap met het rode kruisje (meestal
   **Site bouwen**). Scrol naar de rode tekst.

**Wat de melding betekent:**

| Je ziet | Wat er mis is | Oplossing |
|---|---|---|
| `"waterkabinet" staat in src/_data/projectOrder.json, maar het bestand src/projects/waterkabinet.md bestaat niet.` | Typfout in de volgorde, of het bestand heeft een andere naam. | Maak de naam in de volgorde en de bestandsnaam precies gelijk. |
| `"ergens" staat twee keer in src/_data/projectOrder.json.` | Een project staat dubbel in de volgorde. | Haal één van de twee weg. |
| `… gebruikt de categorie "films", maar die staat niet in src/_data/projectCategories.json.` | Typfout in `categories:` of een categorie die nog niet bestaat. | Gebruik een van de genoemde categorieën, of [voeg de categorie toe](#8-een-categorie-toevoegen-of-aanpassen). |
| `Afbeelding niet gevonden: "projects/waterkabinet/cover.jpg" …` | De foto staat er niet, of de naam is net anders (hoofdletters, `.jpg` / `.jpeg`). | Vergelijk het pad letter voor letter met de foto in `src/assets/img/`. |
| `Foto 2 in src/projects/… heeft geen "alt:".` | Een foto in de carrousel mist de beschrijving. | Voeg `alt:` toe onder die foto. |
| `… heeft geen "title:"` of `… heeft geen "categories:"` | Een verplichte regel ontbreekt. | Voeg de regel toe (zie het voorbeeld in [3](#stap-3-maak-het-projectbestand)). |
| `Having trouble parsing data file ./src/_data/projectOrder.json` met `Expected ',' or ']' … (line 3 column 3)` | Een komma of aanhalingsteken vergeten in een `.json`-bestand. | Kijk op de genoemde regel (*line*) en de regel erboven. Zie [10](#10-schrijfregels-zo-voorkom-je-fouten). |
| `Having trouble reading front matter from template ./src/projects/hoe-samen.md` met `bad indentation` of `missed comma` en een regelnummer | Iets klopt niet tussen de twee `---` van dat project: vaak een titel zonder aanhalingstekens, een vergeten `]` of verkeerd inspringen. | Kijk op het genoemde regelnummer (het eerste getal tussen haakjes). |

Een melding die begint met `[let op]` is geen fout: de site wordt gewoon gebouwd.
Die melding betekent dat er een projectbestand is dat niet in de volgorde staat, en dus niet
op de site te zien is. Dat is prima als je het project bewust hebt verborgen.

**Kom je er niet uit?** Maak de laatste wijziging ongedaan: ga naar het bestand,
klik op **History**, open de vorige versie en neem de oude tekst over.

---

## 12. Werken op je eigen computer: opslaan en publiceren

Werk je niet op github.com maar in een map op je eigen computer (bijvoorbeeld samen
met een AI-assistent), dan moet je je wijzigingen zelf naar GitHub sturen. Dat gaat
in twee stappen:

- **Commit**: je legt je wijzigingen vast, met een korte omschrijving.
- **Push**: je stuurt die vastgelegde wijzigingen naar GitHub. Daarna bouwt GitHub de
  site opnieuw en staat je wijziging na een paar minuten online.

### Eenmalig: de site op je computer zetten

1. Installeer [GitHub Desktop](https://desktop.github.com/) en log in met je
   GitHub-account.
2. Kies **File → Clone repository**, zoek `guus-dh/guusdehoop` en klik op **Clone**.
   De map met de site staat nu op je computer.

### Met GitHub Desktop (makkelijkst)

1. **Haal eerst de nieuwste versie op**: klik bovenaan op **Fetch origin**. Staat er
   daarna **Pull origin**, klik daar dan op. Doe dit altijd voordat je begint, zeker
   als je ook weleens op github.com iets aanpast.
2. Maak je wijzigingen (zelf of met een AI-assistent).
3. In GitHub Desktop zie je links welke bestanden zijn veranderd. Klik erop om te zien
   wat er precies anders is. Haal het vinkje weg bij bestanden die niet mee moeten.
4. Typ linksonder bij **Summary** een korte omschrijving, bijvoorbeeld
   `Project waterkabinet toegevoegd`, en klik op **Commit to main**.
5. Klik bovenaan op **Push origin**.
6. Kijk na een paar minuten of het gelukt is (🟡 / ✅ / ❌, zie
   [hoofdstuk 2](#2-een-bestand-aanpassen-op-github)).

### Met de terminal

```bash
git pull                                       # eerst de nieuwste versie ophalen
git status                                     # zien wat er veranderd is
git add -A                                     # alle wijzigingen klaarzetten
git commit -m "Project waterkabinet toegevoegd"  # vastleggen met omschrijving
git push                                       # naar GitHub sturen
```

### Tips

- **Eén onderwerp per commit**, met een omschrijving die zegt wat je deed. Dan kun je
  later makkelijk terugvinden (of terugdraaien) wat er veranderde.
- **Push geweigerd?** Zie je iets als `rejected` of `fetch first`, dan staat er op
  GitHub een nieuwere versie (bijvoorbeeld door een wijziging via github.com). Haal die
  eerst op (**Pull origin** of `git pull`) en push daarna opnieuw.
- **Melding over een conflict?** Dan is hetzelfde stuk tekst op twee plekken anders
  aangepast. Stop en vraag hulp; los dit niet op goed geluk op.

---

## 13. Werken met een AI-assistent

Werk je met een AI-assistent die in deze map kan werken (bijvoorbeeld Claude Code,
Cursor of GitHub Copilot)? Dan kun je gewoon vragen wat je wilt, bijvoorbeeld:

- *"Voeg een nieuw project toe: Stadsbeek, categorie onderzoek, na waterkabinet."*
- *"Zet ergens bovenaan."*
- *"Verberg het project close watch."*
- *"Zet deze drie foto's als carrousel bij uit-zicht."*

De assistent volgt dan vaste instructies voor deze site (in
`.claude/skills/projecten/SKILL.md`; andere assistenten vinden die via `AGENTS.md`). De
assistent vraagt zelf naar wat ontbreekt, zoals de tekst, de categorie, de foto's en een korte
beschrijving per foto, verzint geen teksten en controleert of de site nog gebouwd kan
worden. Kijk na afloop altijd even of het resultaat klopt, en stuur de wijzigingen
daarna naar GitHub (zie [hoofdstuk 12](#12-werken-op-je-eigen-computer-opslaan-en-publiceren)).
De assistent kan dat ook voor je doen, maar vraagt dan eerst of het mag.

---

## 14. Een project toevoegen met Claude (gratis)

Met de gratis versie van [Claude](https://claude.ai) kun je je projecten laten
voorbereiden: Claude schrijft de bestanden, jij zet ze op GitHub. Claude kan zelf niet in
de site kijken en onthoudt niets tussen gesprekken. Daarom geef je Claude aan het begin
van elk gesprek de instructies van deze site.

### Stap 1: start een gesprek met de instructies

1. Open op GitHub het bestand `voor-claude.md` (in de hoofdmap).
2. Klik rechtsboven op het **kopieer-icoon** (*Copy raw file*).
3. Start op [claude.ai](https://claude.ai) een nieuw gesprek, plak de tekst en verstuur.
4. Claude vraagt wat je wilt doen.

> **Tip:** heb je in Claude de mogelijkheid om een *Project* te maken, plak de tekst dan
> één keer bij de instructies van dat project. Elk gesprek in dat project kent de
> instructies dan al.

### Stap 2: vertel wat je wilt

Bijvoorbeeld:

- *"Ik wil een nieuw project toevoegen."*
- *"Pas de tekst van waterkabinet aan."*
- *"Zet ergens bovenaan."*
- *"Verberg het project close watch."*

Claude vraagt dan in één keer naar alles wat nodig is: titel, categorie, de soort project
(alleen tekst, carrousel met vaste tekst, of carrousel met tekst per foto), de tekst, de
foto's en de plek in de volgorde.

- **Foto's:** upload ze gewoon in het gesprek. Claude kan ze bekijken en stelt zelf een
  beschrijving per foto voor (`alt`) en kiest welk deel van de achtergrondfoto zichtbaar
  blijft. Controleer die voorstellen.
- **Volgorde:** Claude kan de huidige volgorde niet zien. Open op GitHub
  `src/_data/projectOrder.json`, kopieer de inhoud (*Copy raw file*) en plak die in het
  gesprek.
- **Bestaande tekst aanpassen:** plak de huidige inhoud van het projectbestand in het
  gesprek, op dezelfde manier.

### Stap 3: zet het resultaat op GitHub

Claude antwoordt altijd met dezelfde vijf onderdelen. Werk ze van boven naar beneden af:

1. **Foto's uploaden:** hernoem de foto's op je computer zoals Claude aangeeft, zet ze in
   een map met de projectnaam en sleep die map naar `src/assets/img/projects/` (zie
   [hoofdstuk 6](#6-fotos-toevoegen)).
2. **Projectbestand:** maak in `src/projects/` een nieuw bestand met de naam die Claude
   geeft, en plak de inhoud (zie [hoofdstuk 3](#3-een-project-toevoegen)). Gebruik de
   kopieerknop rechtsboven het codeblok in Claude, zodat je precies alles meeneemt.
3. **Volgorde:** open `src/_data/projectOrder.json`, klik op het potloodje, selecteer
   alles, en vervang het door wat Claude gaf.
4. **Op GitHub zetten:** bij elke stap **Commit changes**, en na een paar minuten kijken of
   er een ✅ staat (zie [hoofdstuk 2](#2-een-bestand-aanpassen-op-github)).
5. **Controleren:** kijk op de site of de tekst, de foto's en de beschrijvingen kloppen.

### Ging er iets mis?

Staat er een ❌, kopieer dan de rode foutmelding uit het tabblad **Actions** (zie
[hoofdstuk 11](#11-er-gaat-iets-mis-foutmeldingen)) en plak die in hetzelfde gesprek.
Claude legt uit wat er mis is en geeft het verbeterde bestand.

### Goed om te weten

- De gratis versie heeft een limiet per dag. Voor af en toe een project is dat ruim
  genoeg; veel grote foto's in één gesprek gebruiken die limiet sneller op.
- Claude verzint geen teksten, maar kan wel helpen met formuleren als je daarom vraagt.
  Lees altijd na wat er op de site komt.

---

## Voor ontwikkelaars

Lokaal werken (Node 20 of nieuwer):

```bash
npm install
npm start        # ontwikkelserver op http://localhost:8080 (prototype op /prototype/)
npm run build    # bouwt de site naar _site/
```

- `eleventy.config.js`: configuratie, filters en collecties.
- `lib/`: projectvolgorde en controles (`projects.js`), beeldverwerking met
  eleventy-img (`images.js`, `panel-data.js`). Foutmeldingen zijn bewust Nederlands.
- `src/_includes/`: layout, partials en macros (`panel`, `carousel`, `tags`, `picture`).
- `src/assets/css/`: native CSS in cascade layers, één bestand per component.
- `src/assets/js/`: `accordion.js` en `carousel.js` (ES-modules). Zonder JavaScript
  staan alle panelen open onder elkaar.
- `prototype/index.html`: het oorspronkelijke prototype, alleen ter vergelijking.
  Het komt niet in de build.
- `.github/workflows/deploy.yml`: bouwt en publiceert de site bij elke push naar
  `main`. Zet in de repository bij **Settings → Pages → Build and deployment** de
  *Source* op **GitHub Actions**. Een eigen domein stel je daar ook in
  (*Custom domain*); een `CNAME`-bestand is bij publiceren via Actions niet nodig.
- Zolang de site op `guus-dh.github.io/guusdehoop/` staat, zet de workflow
  `ELEVENTY_PATH_PREFIX: /guusdehoop/`. Eleventy (`HtmlBasePlugin`) zet dan `/guusdehoop/` voor alle
  interne links. **Haal die regel uit de workflow weg zodra het eigen domein werkt**,
  anders verwijzen CSS en foto's naar een map die niet bestaat.
