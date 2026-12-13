# Challenge 1 – Steen, papier, schaar (uitwerking)

Deze challenge doe je helemaal in Teachable Machine. Er is dus geen code.
Hieronder staat wat je bij het aftekenen laat zien, met voorbeeldantwoorden.

## Mijn model

| Klasse | Aantal webcambeelden |
|--------|----------------------|
| Steen  | 120 |
| Papier | 115 |
| Schaar | 130 |
| Niks   | 100 (alleen achtergrond, geen hand) |

Het project is opgeslagen als `steen-papier-schaar.tm` (☰ → Project downloaden als bestand).

## Onderzoeksnotities: kan ik mijn model verwarren?

| Situatie | Wat deed het model? | Waarom denk ik dat? |
|----------|---------------------|---------------------|
| Half in beeld | Twijfelt tussen Steen en Niks, de balkjes springen heen en weer. | Bij het trainen zat mijn hand altijd helemaal in beeld. Dit soort beelden heeft het model nooit gezien. |
| Iemand anders | Steen en Papier gaan goed, Schaar wordt vaak Papier. | Mijn buurman houdt zijn vingers anders. Het model kent alleen mijn hand. |
| Ander licht | Bij de lamp uit zegt het vaak Niks of Steen. | Het beeld is donkerder dan alle trainingsbeelden. Het model kijkt ook naar licht en kleur. |

## Uitleg in eigen woorden

- **Klasse:** een groep die het model moet herkennen, bijvoorbeeld Steen.
- **Model:** het resultaat van het trainen. Je geeft het een nieuw beeld en het zegt bij welke klasse het hoort, met een zekerheid.
- **Waarom een klasse Niks?** Een model kiest altijd een van zijn klassen. Zonder Niks zegt het dus ook Steen, Papier of Schaar als er geen hand in beeld is. Met Niks kan het zeggen dat er niets te herkennen is.

## Aftekenen

- [ ] Model herkent live steen, papier en schaar.
- [ ] Uitleg klasse en model.
- [ ] Onderzoeksnotities (3 situaties).
- [ ] Uitleg klasse Niks.
