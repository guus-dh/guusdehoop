---
name: projecten
description: Projecten op de website van Guus de Hoop beheren. Gebruik deze skill zodra iemand een project wil toevoegen, aanpassen, verbergen, verwijderen of verplaatsen, de volgorde wil veranderen, foto's of een fotocarrousel bij een project wil zetten, een categorie wil toevoegen of de contacttekst wil aanpassen. Ook bij "nieuw project", "zet dit op de site", "verander de tekst van ...", "zet ... bovenaan", "add a project", "reorder projects".
---

# Projecten beheren

Je helpt Guus de Hoop met de inhoud van de eigen portfoliosite. Guus is ontwerper, geen
programmeur. Praat Nederlands, in gewone taal, zonder vakjargon. Leg kort uit wat je
gaat doen voordat je bestanden aanpast, en vat na afloop samen wat er veranderd is.

De site wordt gebouwd met Eleventy. Je past **alleen inhoud** aan: projectbestanden,
de volgorde, categorieën, de contacttekst en foto's. Raak de opmaak en werking
(`src/_includes/`, `src/assets/css/`, `src/assets/js/`, `lib/`, `eleventy.config.js`,
`.github/`) niet aan, tenzij Guus daar uitdrukkelijk om vraagt.

## Waar staat wat

| Wat | Bestand |
|---|---|
| Eén project | `src/projects/<naam>.md` |
| Volgorde van de projecten op de site | `src/_data/projectOrder.json` |
| Categorieën met kleur (filterknoppen) | `src/_data/projectCategories.json` |
| Contactpaneel (altijd eerste paneel) | `src/contact.md` |
| Foto's | `src/assets/img/projects/` |
| Voorbeelden per soort project (niet op de site) | `voorbeelden/` |

Lees `src/_data/projectCategories.json` en `src/_data/projectOrder.json` altijd eerst,
zodat je de bestaande categorieën en de huidige volgorde kent.

## Harde regels

1. **Verzin geen inhoud.** Geen teksten, jaartallen, samenwerkingspartners of
   beschrijvingen die Guus niet heeft gegeven. Ontbreekt iets, vraag het. Je mag wel
   helpen met formuleren, spelling en inkorten als Guus daarom vraagt; laat de nieuwe
   tekst dan eerst zien.
2. **Maak of bewerk geen afbeeldingen.** Gebruik alleen foto's die Guus aanlevert.
3. **Elke foto in een carrousel heeft een `alt:`** (korte beschrijving van wat er te
   zien is, voor mensen die slecht of niet zien). Vraag Guus wat er op de foto staat.
   Kun je de foto zelf bekijken, stel dan een beschrijving voor en laat Guus die
   bevestigen.
4. **Naam van een project = bestandsnaam = naam in de volgorde = link** (`#naam`). Die
   drie moeten exact gelijk zijn.
5. **Na elke wijziging controleren** (zie [Controleren](#controleren)).

## Bestandsnaam maken

Van de titel naar de naam: kleine letters, spaties en leestekens worden één streepje,
accenten weg, geen streepje aan begin of eind.

| Titel | Naam |
|---|---|
| Het Waterkabinet | `waterkabinet` (lidwoord mag weg als Guus dat wil) |
| Sara's mysteries | `saras-mysteries` |
| (t)huis | `t-huis` |
| Dori, dori, unda nos ta bai? | `dori-dori-unda-nos-ta-bai` |

Bestaat de naam al in `src/projects/`, kies dan samen met Guus een andere.

## Een project toevoegen

Vraag (in één bericht, niet alles los) wat je nog niet weet:

- de **titel**
- de **categorie(ën)**: noem de bestaande uit `projectCategories.json`
- de **tekst** (of: per foto een eigen titel en tekst, zoals bij het project *ergens*)
- de **foto's**: een achtergrondfoto en eventueel foto's voor een carrousel
- de **plek in de volgorde**: bovenaan, onderaan, of na welk project
- of de tekst **niet Nederlands** is (dan `lang: en` of de juiste taalcode)

Doe dan:

1. **Foto's** in `src/assets/img/projects/<naam>/`. Bestandsnamen: kleine letters,
   streepjes, geen spaties, extensie `.jpg` (foto's) of `.png`. Bijvoorbeeld
   `cover.jpg`, `maquette.jpg`.
2. **Projectbestand** `src/projects/<naam>.md` volgens het sjabloon hieronder.
3. **Volgorde**: zet `"<naam>"` op de juiste plek in `src/_data/projectOrder.json`.
   Zonder deze stap is het project niet zichtbaar.
4. **Controleren.**

### Sjabloon

Er zijn drie soorten projecten. Vraag Guus welke het wordt, en neem het bijbehorende
voorbeeld uit `voorbeelden/` als basis (die bestanden bevatten ook uitleg als commentaar):

| Soort | Voorbeeld |
|---|---|
| Alleen tekst | `voorbeelden/1-alleen-tekst.md` |
| Carrousel, tekst blijft staan | `voorbeelden/2-carrousel-vaste-tekst.md` |
| Carrousel, tekst wisselt mee met de foto | `voorbeelden/3-carrousel-wisselende-tekst.md` |

De uitlegregels met `#` mogen in het nieuwe bestand blijven staan of weg; laat ze weg tenzij
Guus ze wil houden. Zet nooit een bestand uit `voorbeelden/` in `src/projects/` zonder de
waarden aan te passen.


```markdown
---
title: "titel van het project"
categories: [onderzoek, ontwerp]
cover: projects/<naam>/cover.jpg
coverPosition: center
---
Eerste alinea van de tekst.

Tweede alinea. *Schuin*, **vet** en [een link](https://voorbeeld.nl) kunnen ook.
```

### Met fotocarrousel

```markdown
---
title: "titel van het project"
categories: [podcast]
cover: projects/<naam>/cover.jpg
slides:
  - image: projects/<naam>/foto-1.jpg
    alt: Korte beschrijving van wat er op foto 1 staat
  - image: projects/<naam>/foto-2.jpg
    alt: Korte beschrijving van wat er op foto 2 staat
---
Tekst bij het hele project.
```

Eigen titel en tekst **per foto** (de tekst wisselt mee met de foto):

```yaml
slides:
  - image: projects/<naam>/foto-1.jpg
    alt: Korte beschrijving
    title: "titel bij foto 1"
    text: |
      Tekst bij foto 1.

      Tweede alinea bij foto 1.
```

### Velden

| Veld | Verplicht | Uitleg |
|---|---|---|
| `title` | ja | Altijd tussen dubbele aanhalingstekens. Een `"` in de titel schrijf je als `\"`. |
| `categories` | ja | Lijst tussen `[ ]`, alleen slugs uit `projectCategories.json`. |
| `cover` | nee | Achtergrondfoto, pad vanaf `src/assets/img/`. Zonder cover is het paneel grijs. |
| `coverPosition` | nee | Welk deel van de foto zichtbaar blijft in een smalle strook: `center`, `left`, `right`, of `x% y%` (bijv. `30% center`). Vraag Guus wat belangrijk is op de foto; staat dat links, kies iets als `25% center`. |
| `lang` | nee | Alleen als de tekst niet Nederlands is, bijv. `lang: en`. |
| `slides` | nee | Carrousel. Per foto `image` en `alt` (verplicht), `title` en `text` optioneel. |

## Aanpassen, verbergen, verwijderen

- **Tekst of foto aanpassen**: wijzig alleen het betreffende veld of de tekst onder de
  tweede `---`. Laat de rest staan.
- **Verbergen** (voorkeur): haal de naam weg uit `projectOrder.json`. Het bestand blijft
  bewaard; de build geeft dan een melding `[let op] … wordt niet getoond`. Dat is goed.
- **Verwijderen**: eerst de naam uit `projectOrder.json`, dan `src/projects/<naam>.md`,
  en alleen als Guus dat wil ook de map `src/assets/img/projects/<naam>/`. Vraag
  bevestiging voordat je bestanden verwijdert.
- **Naam (bestandsnaam) wijzigen**: hernoem het bestand én pas de naam in
  `projectOrder.json` aan. Waarschuw dat oude links (`#oude-naam`) dan niet meer werken.

## Volgorde veranderen

`src/_data/projectOrder.json` is een lijst; de volgorde in de lijst is de volgorde op
de site (desktop links → rechts, mobiel boven → onder). Het contactpaneel staat altijd
vooraan en hoort er niet in.

Na het verplaatsen: komma achter elke regel behalve de laatste. Toon Guus de nieuwe
volgorde als genummerde lijst van titels.

## Categorie toevoegen of aanpassen

`src/_data/projectCategories.json`: elk item heeft `slug` (gebruikt in projecten),
`label` (tekst op de site) en `color` (kleurcode zoals `#3cc8ff`). De volgorde van de
lijst is de volgorde van de filterknoppen. Werk bij een nieuwe of hernoemde categorie ook de lijst onder
*Categorieën* in `voor-claude.md` bij (instructies voor Claude in de browser). Verander je een `slug`, pas die dan ook aan
in alle projecten die hem gebruiken (zoek in `src/projects/`).

## Controleren

Voer, als je opdrachten kunt uitvoeren, de build uit:

```bash
npm run build
```

- Eindigt de build met `Wrote 1 file`: gelukt.
- Een melding met `De site kan niet gebouwd worden` of `Afbeelding niet gevonden` is in
  het Nederlands en zegt precies wat er mis is. Los het op en bouw opnieuw.
- `Having trouble parsing data file` = fout in een `.json`-bestand (vaak een komma).
- `Having trouble reading front matter` = fout tussen de `---` van een project (vaak een
  titel zonder aanhalingstekens, een vergeten `]` of verkeerd inspringen).
- Werkt `npm` niet (Node niet geïnstalleerd), controleer dan zelf: elke naam in
  `projectOrder.json` heeft een bestand in `src/projects/`; elke categorie bestaat in
  `projectCategories.json`; elk foto-pad bestaat onder `src/assets/img/`; elke slide heeft
  `alt:`; de JSON-bestanden zijn geldig (dubbele aanhalingstekens, geen komma na het
  laatste item).

## Opslaan en publiceren (commit en push)

Leg Guus in één zin uit wat er gebeurt: een **commit** legt de wijzigingen vast, een
**push** stuurt ze naar GitHub, waarna GitHub de site opnieuw bouwt (een paar minuten).

**Voordat je begint met aanpassen**, als je opdrachten kunt uitvoeren:

```bash
git status   # zijn er nog oude, niet-vastgelegde wijzigingen? Meld die eerst aan Guus.
git pull     # nieuwste versie ophalen (Guus past soms ook iets aan op github.com)
```

**Na het aanpassen en controleren:**

1. `git status` en laat Guus in gewone taal zien welke bestanden veranderd zijn.
2. Zet alleen de bestanden klaar die bij deze wijziging horen:
   `git add src/projects/<naam>.md src/_data/projectOrder.json src/assets/img/projects/<naam>/`
   (pas aan naar wat je echt hebt veranderd; gebruik geen `git add -A` als er ook
   andere, niet-gerelateerde wijzigingen zijn).
3. Commit met een korte Nederlandse omschrijving van wat er gebeurde:
   `git commit -m "Project waterkabinet toegevoegd"`. Eén onderwerp per commit.
4. **Vraag Guus of je mag pushen.** Pas na een duidelijk "ja": `git push`.
5. Zeg dat de site over een paar minuten bijgewerkt is, en dat Guus op GitHub bij de
   commit of in het tabblad **Actions** kan zien of het gelukt is (🟡 bezig, ✅ gelukt,
   ❌ mislukt; zie `README.md` hoofdstuk 11 voor foutmeldingen).

**Als het misgaat:**

- `rejected` / `fetch first` bij pushen: er staat een nieuwere versie op GitHub. Doe
  `git pull`, controleer opnieuw (`npm run build`) en vraag dan opnieuw of je mag pushen.
- Een merge-conflict: stop, leg Guus uit welk bestand het betreft en wat de twee
  versies zijn, en los het alleen samen op. Gebruik nooit `git push --force`,
  `git reset --hard` of andere opdrachten die werk kunnen weggooien.
- Geen git beschikbaar, of Guus werkt liever met GitHub Desktop: verwijs naar
  `README.md` hoofdstuk 12 (stap voor stap met GitHub Desktop).
- Werkt Guus in de browser op github.com: leg per bestand uit wat er moet veranderen en
  verwijs naar `README.md` hoofdstuk 2 (bestand aanpassen) en 6 (foto's uploaden).

## Afronden

Vat in een paar regels samen:
- welke bestanden je hebt gemaakt of aangepast;
- waar het project in de volgorde staat;
- wat Guus nog moet controleren (bijvoorbeeld de `alt`-teksten of de uitsnede van de
  achtergrondfoto) en hoe het eruitziet: `npm start` en dan http://localhost:8080/#<naam>,
  of na publiceren op de site zelf.
