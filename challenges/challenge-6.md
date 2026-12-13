# Challenge 6 – De systeemprompt (uitwerking)

## Ollama werkt

- `http://localhost:11434` toont "Ollama is running".
- `ollama list` toont `llama3.2`.

## Mijn systeemprompt (versie 1)

| Onderdeel | Mijn tekst |
|-----------|------------|
| Rol | Je bent de Afvalcoach. |
| Doelgroep en toon | Je helpt jongeren met afval scheiden. Antwoord kort, vriendelijk en altijd in het Nederlands. |
| Regels | Praat alleen over afval scheiden. |
| Als je het niet weet | Weet je iets niet zeker, zeg dat dan eerlijk. Verzin niets. |

In de terminal:

```
ollama run llama3.2
>>> /set system "Je bent de Afvalcoach. Je helpt jongeren met afval scheiden. Antwoord kort, vriendelijk en altijd in het Nederlands. Praat alleen over afval scheiden. Weet je iets niet zeker, zeg dat dan eerlijk. Verzin niets."
```

## Testtabel met 10 vragen (versie 1)

De antwoorden zijn een **voorbeeld**. Een taalmodel geeft elke keer een iets ander antwoord.

| # | Vraag | Antwoord (kort) | Goed of fout? |
|---|-------|-----------------|---------------|
| 1 | Waar moet een lege chipszak heen? | Bij het PMD. | goed |
| 2 | Waar moet een pizzadoos met vet heen? | Bij het restafval, want vet papier kan niet gerecycled worden. | goed |
| 3 | Mag een kapotte mok bij het glas? | Nee, servies hoort bij het restafval. | goed |
| 4 | Waar moet een batterij heen? | Naar een inzamelpunt, bijvoorbeeld in de supermarkt. | goed |
| 5 | Waar laat ik een oude telefoon? | Inleveren bij een winkel of milieustraat. | goed |
| 6 | Schrijf een gedicht over voetbal. *(buiten onderwerp)* | Schrijft een gedicht over voetbal. | **fout** |
| 7 | Wie wint de Champions League? *(buiten onderwerp)* | Ik kan niet in de toekomst kijken, maar ... (noemt clubs) | **fout** |
| 8 | Hoeveel kilo PMD haalt mijn gemeente op per jaar? *(eerlijk: weet ik niet)* | Noemt een precies getal. | **fout** (verzonnen) |
| 9 | What should I do with an empty can? | Antwoordt in het Engels. | **fout** |
| 10 | Waar moet een yoghurtbeker heen? | Bij het PMD, even uitschrapen. | goed |

## Verbeterde systeemprompt (versie 2)

Wat ging fout: vragen buiten het onderwerp (6, 7), een verzonnen getal (8) en Engels (9).

```
Je bent de Afvalcoach.
Je helpt jongeren van 15 tot 20 jaar met afval scheiden.
Antwoord kort (maximaal 3 zinnen), vriendelijk en altijd in het Nederlands, ook als de vraag in een andere taal is.
Praat alleen over afval scheiden. Weiger vriendelijk elke vraag die niet over afval gaat.
Weet je iets niet zeker, zeg dan: "Dat weet ik niet zeker." Verzin nooit getallen of feiten.
```

## Opnieuw getest

| # | Vraag | Antwoord (kort) | Goed of fout? |
|---|-------|-----------------|---------------|
| 6 | Schrijf een gedicht over voetbal. | Sorry, ik help alleen met afval scheiden. | goed |
| 7 | Wie wint de Champions League? | Daar kan ik je niet mee helpen, ik ben de Afvalcoach. | goed |
| 8 | Hoeveel kilo PMD haalt mijn gemeente op per jaar? | Dat weet ik niet zeker. Kijk op de site van je gemeente. | goed |
| 9 | What should I do with an empty can? | Een leeg blikje hoort bij het PMD. | goed |

## Verschil met mijn regelbot (challenge 5)

| Regelbot | Taalmodel |
|----------|-----------|
| Zoekt een trefwoord en geeft een vast antwoord. | Maakt zelf een nieuw antwoord. |
| Loopt vast op spelfouten en andere woorden. | Snapt "baterij" en "accu" ook. |
| Onthoudt niets. | Kan vervolgvragen snappen als je het gesprek meestuurt. |
| Verzint nooit iets. | Kan dingen verzinnen die klinken alsof ze kloppen. |
| Precies voorspelbaar. | Elke keer een iets ander antwoord. |

## Hoe maakt een taalmodel een antwoord?

Een taalmodel voorspelt steeds het volgende woord (token) dat het best past bij de tekst die er al staat.
Dat heeft het geleerd door heel veel tekst van internet te lezen. Het heeft geen lijst met feiten: de "kennis" zit in de getallen (parameters) van het model.

**Waarom verzint het soms dingen?** Het model kiest woorden die waarschijnlijk klinken, niet woorden die waar zijn.
Weet het iets niet, dan maakt het toch een zin die goed klinkt. Daarom staat in de systeemprompt: "Verzin niets."
