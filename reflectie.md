# Reflectie (voorbeeld voor het eJournal)

> Voorbeelduitwerking. Dit komt in het eJournal, samen met de werkingsvideo, een screenshot van de code, de link naar de repo en de verwerkte feedback.

**A – Aanleiding.** Ik heb een AI-assistent gemaakt die met de webcam of een foto herkent of afval PMD, papier of restafval is. Daarna legt een chatbot uit waar het heen moet.

**B – Belangrijk.** Mijn model herkende gekreukeld papier vaak als restafval (testfoto `papier-02.jpg`: restafval, 61%). In mijn dataset lag bijna al het papier plat. Het model had dus geleerd: plat = papier, gekreukeld = restafval.

**C – Conclusie.** Een model is zo goed als de foto's die je het geeft. Met 20 extra foto's van gekreukeld papier en extra foto's bij lamplicht ging mijn score van 70% naar 85%.
Ik heb ook geleerd dat mijn regelbot nooit iets verzint, maar alleen werkt als je precies zijn trefwoord typt. Het taalmodel snapt spelfouten en vervolgvragen, maar kan wel dingen verzinnen. Daarom gebruik ik het taalmodel met strenge regels, en de regelbot als reserve.

**D – Doen.** Ik ga de volgende keer eerst een kleine testset maken en vroeg testen, zodat ik eerder zie waar het misgaat. En ik maak vanaf het begin foto's op verschillende plekken en bij verschillend licht.

## De twee vragen

1. **Waarom maakt mijn model fouten?** Omdat mijn dataset eenzijdig was. Het kauwgompapiertje (`restafval-01.jpg`) werd in versie 2 "papier", omdat ik veel meer papierfoto's had toegevoegd dan foto's van de andere klassen.
2. **Verschil regelbot en chatbot met taalmodel?** De regelbot zoekt een trefwoord en geeft een vast antwoord: voorspelbaar, maar hij snapt geen spelfouten, andere woorden of vervolgvragen. Het taalmodel maakt zelf een antwoord en kan het gesprek gebruiken, maar kan ook dingen verzinnen.
