# Testrapport – model versie 1

> Voorbeelduitwerking. De bestandsnamen, labels en percentages zijn een voorbeeld van hoe een ingevuld rapport eruitziet.

Onderwerp: Afvalcoach
Klassen: PMD, papier, restafval
Aantal trainingsfoto's per klasse: PMD 34, papier 31, restafval 35

| #  | Bestand          | Wat staat erop?        | Label model | Zekerheid | Goed/fout |
|----|------------------|------------------------|-------------|-----------|-----------|
| 1  | pmd-01.jpg       | PET-fles               | PMD         | 94%       | goed      |
| 2  | pmd-02.jpg       | blikje cola            | PMD         | 88%       | goed      |
| 3  | pmd-03.jpg       | chipszak               | restafval   | 58%       | fout      |
| 4  | pmd-04.jpg       | melkpak                | PMD         | 71%       | goed      |
| 5  | pmd-05.jpg       | yoghurtbeker           | PMD         | 90%       | goed      |
| 6  | pmd-06.jpg       | plastic tasje          | PMD         | 66%       | goed      |
| 7  | pmd-07.jpg       | PET-fles, donker       | restafval   | 52%       | fout      |
| 8  | papier-01.jpg    | krant                  | papier      | 97%       | goed      |
| 9  | papier-02.jpg    | gekreukeld A4'tje      | restafval   | 61%       | fout      |
| 10 | papier-03.jpg    | eierdoos               | papier      | 83%       | goed      |
| 11 | papier-04.jpg    | pizzadoos (schoon)     | papier      | 79%       | goed      |
| 12 | papier-05.jpg    | envelop                | papier      | 92%       | goed      |
| 13 | papier-06.jpg    | tijdschrift            | papier      | 95%       | goed      |
| 14 | papier-07.jpg    | gekreukelde zak        | restafval   | 55%       | fout      |
| 15 | restafval-01.jpg | kauwgompapiertje       | restafval   | 81%       | goed      |
| 16 | restafval-02.jpg | luier                  | restafval   | 93%       | goed      |
| 17 | restafval-03.jpg | stofzuigerzak          | restafval   | 87%       | goed      |
| 18 | restafval-04.jpg | kapotte mok            | PMD         | 63%       | fout      |
| 19 | restafval-05.jpg | pleister               | restafval   | 76%       | goed      |
| 20 | restafval-06.jpg | sigarettenpeuk         | restafval   | 84%       | goed      |

Aantal goed: 14 van de 20
Score: 70%   (14 ÷ 20 × 100)

## Wat ging er fout?
Wat hebben de foute foto's gemeen?

- Gekreukeld papier (nr. 9 en 14) wordt restafval. In mijn dataset ligt bijna al het papier plat.
- Twee foute foto's (nr. 3 en 7) zijn donker of glimmend. Mijn trainingsfoto's zijn bijna allemaal bij daglicht gemaakt.
- De mok (nr. 18) is wit en rond, net als veel PMD-bekers in mijn dataset.

## 2 verbeteringen voor versie 2
Schrijf op wat je gaat doen én waarom.

1. Ik maak 20 extra foto's van gekreukeld papier en gekreukelde papieren zakken, omdat het model nu leert dat "plat" papier is en "gekreukeld" restafval.
2. Ik maak bij elke klasse 10 extra foto's bij lamplicht en in een donkere kamer, omdat het model nu fouten maakt als het licht anders is dan bij het trainen.

---

# Testrapport – model versie 2

> Voorbeelduitwerking.

Wat heb ik veranderd?
1. 20 extra foto's van gekreukeld papier en papieren zakken toegevoegd aan `dataset/papier`.
2. Bij elke klasse 10 extra foto's bij lamplicht en in een donkere kamer toegevoegd.

Aantal trainingsfoto's per klasse: PMD 44, papier 61, restafval 45

| #  | Bestand          | Wat staat erop?        | Label model | Zekerheid | Goed/fout |
|----|------------------|------------------------|-------------|-----------|-----------|
| 1  | pmd-01.jpg       | PET-fles               | PMD         | 96%       | goed      |
| 2  | pmd-02.jpg       | blikje cola            | PMD         | 91%       | goed      |
| 3  | pmd-03.jpg       | chipszak               | restafval   | 54%       | fout      |
| 4  | pmd-04.jpg       | melkpak                | PMD         | 77%       | goed      |
| 5  | pmd-05.jpg       | yoghurtbeker           | PMD         | 92%       | goed      |
| 6  | pmd-06.jpg       | plastic tasje          | PMD         | 70%       | goed      |
| 7  | pmd-07.jpg       | PET-fles, donker       | PMD         | 81%       | goed      |
| 8  | papier-01.jpg    | krant                  | papier      | 98%       | goed      |
| 9  | papier-02.jpg    | gekreukeld A4'tje      | papier      | 84%       | goed      |
| 10 | papier-03.jpg    | eierdoos               | papier      | 86%       | goed      |
| 11 | papier-04.jpg    | pizzadoos (schoon)     | papier      | 82%       | goed      |
| 12 | papier-05.jpg    | envelop                | papier      | 93%       | goed      |
| 13 | papier-06.jpg    | tijdschrift            | papier      | 96%       | goed      |
| 14 | papier-07.jpg    | gekreukelde zak        | papier      | 74%       | goed      |
| 15 | restafval-01.jpg | kauwgompapiertje       | papier      | 59%       | fout      |
| 16 | restafval-02.jpg | luier                  | restafval   | 94%       | goed      |
| 17 | restafval-03.jpg | stofzuigerzak          | restafval   | 85%       | goed      |
| 18 | restafval-04.jpg | kapotte mok            | PMD         | 66%       | fout      |
| 19 | restafval-05.jpg | pleister               | restafval   | 78%       | goed      |
| 20 | restafval-06.jpg | sigarettenpeuk         | restafval   | 83%       | goed      |

Aantal goed: 17 van de 20

Score versie 1: 70%
Score versie 2: 85%

Werkte het? Waarom wel of niet?
Ja, voor een deel. Het gekreukelde papier en de donkere PET-fles gaan nu goed, omdat het model daar nu voorbeelden van heeft gezien.
Maar het kauwgompapiertje wordt nu papier: door de vele extra papierfoto's denkt het model sneller "papier". Ik heb ook nog geen mokken of servies in restafval, daarom blijft de mok fout.
