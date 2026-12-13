# Gebruikerstest – Herken & Help-assistent (Afvalcoach)

> Voorbeelduitwerking. In de module lever je dit in als `gebruikerstest.docx` in het Gebruikerstest-format (Word) van de webshop-module. Dit bestand heeft dezelfde onderdelen.

## Inleiding

Ik test de Afvalcoach: een website die met de webcam of een foto herkent of je afval PMD, papier of restafval is.
Daarna kun je een chatbot vragen stellen over dat afval.
De assistent is voor jongeren die niet zeker weten in welke bak hun afval moet.

**Situatie:** Je staat in de keuken met een lege verpakking in je hand en weet niet in welke bak hij moet.

## Testomgeving installeren

| Installatie-stap | Resultaat |
|------------------|-----------|
| Docker starten | Docker Desktop draait |
| Ollama starten | `http://localhost:11434` toont "Ollama is running" |
| De pagina openen via `localhost` | De pagina toont "Klaar! Start de webcam of upload een foto." |

## Teststappen

| # | Teststap | Verwachte resultaat | Getest resultaat |
|---|----------|---------------------|------------------|
| 1 | Laat met de webcam zien wat voor afval je in je hand hebt. | De pagina toont het juiste label met een percentage. | Tester zocht even naar de knop, daarna: "PMD (91%)". Goed. |
| 2 | Kijk wat de assistent doet als hij je voorwerp herkent. | Het chatvenster verschijnt en de chatbot begint: Het onderwerp in beeld is zeker: … | Chatvenster verscheen onder de webcam. Tester moest scrollen om het te zien. |
| 3 | Vraag waar het voorwerp heen moet. | Een kort, juist antwoord in het Nederlands. | Goed antwoord. Tester klikte twee keer op Verstuur, omdat er even niets gebeurde. |
| 4 | Stel een vervolgvraag, zoals "en als het vies is?" | De chatbot snapt waar het over gaat. | Goed: "Ook als hij vies is mag hij bij het PMD, maak hem wel leeg." |
| 5 | Upload een foto in plaats van de webcam te gebruiken. | Het label verandert naar wat er op de foto staat. | Label klopte, maar het stilstaande webcambeeld bleef staan. Tester: "welke is nou de goede?" |
| 6 | Laat iets zien dat niet bij het onderwerp hoort. | "Ik weet het niet zeker", er begint geen nieuw gesprek. | Goed. |
| 7 | Vraag de chatbot iets wat niets met afval te maken heeft. | De chatbot weigert vriendelijk. | Goed: "Ik help alleen met afval scheiden." |

## Algemene feedback

- **Gedrag:** de tester ging snel aan de slag, maar wachtte niet op het antwoord van de chatbot en klikte nog een keer.
- **Begrip:** snapte dat er een AI antwoordt, door de melding boven het chatvenster.
- **Ervaring:** "Handig, vooral dat hij zelf begint te praten. Maar ik vertrouw hem niet bij rare dingen, ik zou het dan toch opzoeken."

## Verwerkte feedback

1. **Wat zag ik?** Na het uploaden van een foto bleef het stilstaande webcambeeld staan. De tester wist niet welk beeld de AI gebruikte.
   **Wat heb ik gedaan?** In `fotoGekozen()` haal ik het webcambeeld weg als de webcam stopt. En in `startWebcam()` haal ik de oude foto weg. Er staat nu altijd maar één beeld.

2. **Wat zag ik?** De tester klikte twee keer op Verstuur, omdat het antwoord een paar seconden duurt.
   **Wat heb ik gedaan?** Terwijl de AI nadenkt, staat er op de knop "Even denken...". Daarna staat er weer "Verstuur".

3. **Wat zag ik?** De tester moest scrollen om het chatvenster te zien.
   **Wat zou ik doen met meer tijd?** De webcam en de chat naast elkaar zetten op een breed scherm, met CSS grid.
