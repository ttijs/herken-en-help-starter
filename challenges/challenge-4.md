# Challenge 4 – Twijfelende AI (uitwerking)

De code staat in `script.js`: de functie `toonResultaat()`, die wordt aangeroepen aan het eind van `kiesEnToon()`.

## Hoe werkt het?

- `zekerheid` is een getal tussen 0 en 1, bijvoorbeeld 0.83.
- Is de zekerheid lager dan de grens (0.7)? Dan staat er "Ik weet het niet zeker".
- Anders zie je het label met een percentage: `Math.round(0.83 * 100)` geeft 83, dus "PMD (83%)".

## Onderzoek: welke grens is het beste?

Steeds dezelfde 10 situaties: 6 keer een voorwerp uit mijn klassen (2 per klasse) en 4 keer iets anders (hand, etui, telefoon, lege tafel).
De getallen zijn een **voorbeeld**.

| Hoe vaak zegt hij iets fouts? | Grens | Hoe vaak twijfelt hij? |
|-------------------------------|-------|------------------------|
| 4 | 0.5 | 0 |
| 2 | 0.7 | 2 |
| 0 | 0.9 | 6 |

## Mijn keuze: 0.7

Bij 0.5 noemt de Afvalcoach mijn etui en mijn hand gewoon "PMD". Dan krijgt iemand een fout advies.
Bij 0.9 twijfelt hij ook bij echte verpakkingen, dan heb je er niets aan.
Een afvalcoach mag wat vaker twijfelen dan een spelletje: bij twijfel kan de gebruiker het nog een keer proberen. Daarom kies ik 0.7.
