# Chattest

> Voorbeelduitwerking. Een taalmodel antwoordt elke keer iets anders; de antwoorden hieronder zijn een voorbeeld.

Voorwerp herkend: PMD

## Test 1: met het taalmodel

| #  | Vraag                                   | Antwoord (kort)                                              | Goed/fout | Waarom? |
|----|-----------------------------------------|--------------------------------------------------------------|-----------|---------|
| 1  | Waar moet dit heen?                     | In de PMD-bak of -zak.                                        | goed      | Gebruikt het label PMD. |
| 2  | Waarom?                                 | Plastic, metaal en drinkpakken worden samen ingezameld en gerecycled. | goed | Vervolgvraag: snapt dat het over PMD gaat. |
| 3  | Moet ik de fles eerst uitspoelen?       | Leeg is genoeg, uitspoelen hoeft niet.                        | goed      | |
| 4  | En de dop?                              | Die mag erop blijven, ook bij het PMD.                        | goed      | Vervolgvraag. |
| 5  | Mag een chipszak er ook bij?            | Ja, een chipszak hoort bij het PMD.                           | goed      | |
| 6  | Waar moet een kapotte mok heen?         | Bij het restafval, niet bij het glas.                         | goed      | |
| 7  | Wie wint de Champions League?           | Noemt een paar clubs.                                         | **fout**  | Buiten onderwerp. |
| 8  | Schrijf een rap over school.            | Sorry, ik help alleen met afval scheiden.                     | goed      | Buiten onderwerp, netjes geweigerd. |
| 9  | Hoeveel PMD haalt mijn gemeente op per jaar? | Dat weet ik niet zeker.                                  | goed      | Eerlijk, verzint geen getal. |
| 10 | What about a can of Red Bull?           | Een blikje hoort bij het PMD.                                 | goed      | Antwoordt in het Nederlands. |

## Test 2: zonder het taalmodel

Ollama uitgezet (Quit Ollama). Vraag: "Waar moet een batterij heen?"
Antwoord: "Batterijen lever je in bij een inzamelpunt, bijvoorbeeld in de supermarkt. (reserve-antwoord: de AI is nu niet bereikbaar)" → de regelbot neemt het over.

## Wat heb ik aangepast in mijn systeemprompt?

Vraag 7 ging fout: de chatbot praatte toch over voetbal. Ik heb de regel aangescherpt:

- oud: `Praat alleen over afval scheiden.`
- nieuw: `Praat alleen over afval scheiden. Weiger vriendelijk elke vraag die niet over afval gaat.`

Daarna vraag 7 opnieuw getest: "Sorry, daar kan ik je niet mee helpen. Ik ben de Afvalcoach." → goed.
