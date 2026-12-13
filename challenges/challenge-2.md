# Challenge 2 – Het slechte-data-experiment (uitwerking)

Ook deze challenge doe je in Teachable Machine, zonder code.
De getallen hieronder zijn een **voorbeeld**. Jouw getallen zijn anders, maar het patroon is meestal hetzelfde.

## Opzet

| | Model A: slechte data | Model B: goede data |
|-|-----------------------|---------------------|
| Klassen | Pen, Schaar | Pen, Schaar |
| Foto's per klasse | 30 | 30 |
| Achtergrond | Pen alleen tegen de witte muur, schaar alleen op tafel | Allebei op muur, tafel, vloer en tas |
| Licht en hoek | Steeds hetzelfde | Daglicht, lamp, van boven en van opzij |

## Testen: 10 keer, achtergronden omgedraaid

Bij beide modellen precies dezelfde 10 tests: 5 keer de pen op tafel en 5 keer de schaar tegen de muur.

| | Model A (slechte data) | Model B (goede data) |
|-|------------------------|----------------------|
| Aantal goed (van 10) | 2 | 9 |
| Score in procenten | 2 ÷ 10 × 100 = 20% | 9 ÷ 10 × 100 = 90% |
| Wat ging vooral fout? | De pen op tafel werd bijna altijd Schaar, de schaar tegen de muur bijna altijd Pen. | Eén keer een pen schuin van opzij werd Schaar. |

## Drie zinnen uitleg: waarom faalt model A?

Model A heeft niet naar de pen en de schaar gekeken, maar naar de achtergrond.
Bij elke foto van de pen zat een witte muur, dus het model leerde: witte muur = Pen.
Als je de achtergronden omdraait, kiest het model daarom steeds de verkeerde klasse.

## Voorbeeld uit de echte wereld

Een model dat huidkanker moet herkennen, is vooral getraind met foto's van mensen met een lichte huid.
Bij mensen met een donkere huid maakt het dan veel meer fouten. Dat is gevaarlijk, want een ziekte kan zo gemist worden.
Dit heet **bias**: eenzijdige data geeft een scheef model.

## Wat betekent dit voor mijn eigen dataset? (Afvalcoach)

Ik fotografeer PMD, papier en restafval allemaal op dezelfde plekken: aanrecht, tafel, vloer en buiten.
Zo kan het model niet leren dat bijvoorbeeld "aanrecht = PMD".
Ik wissel ook af in licht en hoek, en ik gebruik veel verschillende verpakkingen.

## Aftekenen

- [ ] Ingevulde tabel met 10 tests per model.
- [ ] Drie zinnen uitleg.
- [ ] Voorbeeld uit de echte wereld.
- [ ] Wat het betekent voor de eigen dataset.
