# Challenge 5 – Regelbot (uitwerking)

De regelbot staat in de map `regelbot`. Open hem via `localhost/.../regelbot/`.

## Test door een medestudent (5 vragen die ik niet had bedacht)

| # | Vraag | Werkt het? | Antwoord van de bot |
|---|-------|------------|---------------------|
| 1 | Waar moet mijn lege colablik heen? | ja | Blikjes horen bij het PMD. |
| 2 | Waar gooi ik een batterij weg? | ja | Batterijen lever je in bij een inzamelpunt ... |
| 3 | Waar moet een baterij heen? | nee | Sorry, dat weet ik niet. |
| 4 | Waar moet een kartonnen doos heen? | ja | Karton gaat bij het oud papier ... |
| 5 | En waarom? | nee | Sorry, dat weet ik niet. |

## 3 vragen waarop de bot vastloopt

| Vraag | Wat zegt de bot? | Waarom loopt hij vast? |
|-------|------------------|------------------------|
| "Waar moet een baterij heen?" | Sorry, dat weet ik niet. | **Spelfout.** `includes()` zoekt precies het woord `batterij`. Eén letter anders en het woord wordt niet gevonden. |
| "Waar moet een accu heen?" | Sorry, dat weet ik niet. | **Ander woord met dezelfde betekenis.** De bot kent alleen zijn eigen trefwoorden, niet wat ze betekenen. |
| "En waarom?" (na een vraag over een blikje) | Sorry, dat weet ik niet. | **Vervolgvraag.** De bot onthoudt niets. Elke vraag staat op zichzelf. |

Nog een rare: "Mag een fles in de glasbak of bij het pak?" bevat `fles` én `pak`. De laatste regel die past wint, dus je krijgt het antwoord over pakken.

## Waarom kan een regelbot dit niet?

Een regelbot begrijpt de vraag niet. Hij kijkt alleen of een vast stukje tekst in de vraag staat.
Alles wat de maker niet van tevoren heeft bedacht, kan hij niet beantwoorden.

## Wat zou een slimmere chatbot anders moeten doen?

- De betekenis van een vraag snappen, ook met spelfouten of andere woorden.
- Het gesprek onthouden, zodat "en waarom?" ook werkt.
- Zelf een antwoord maken in plaats van alleen kiezen uit een lijst.

Dat kan een taalmodel. Maar een taalmodel kan ook dingen verzinnen. Een regelbot doet dat nooit: hij zegt alleen wat erin staat.
