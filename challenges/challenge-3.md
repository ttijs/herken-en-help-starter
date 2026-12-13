# Challenge 3 – Model in de browser (uitwerking)

De code staat in `index.html` en `script.js` in de hoofdmap. Het model staat in `model/`.

## Waar wordt het model geladen?

In `script.js`, in de functie `laadModel()`:

```js
model = await tmImage.load("model/model.json", "model/metadata.json");
```

`await` wacht tot het model helemaal geladen is. Lukt het niet, dan gaat de code naar `catch` en zie je een melding op de pagina.

## Wat geeft `predict()` terug?

Een **array** met voor elke klasse een object:

```js
[
  { className: "PMD",       probability: 0.91 },
  { className: "papier",    probability: 0.06 },
  { className: "restafval", probability: 0.03 }
]
```

`probability` is de kans tussen 0 en 1. Samen zijn ze 1 (100%).

## Hoe kiest de for-loop het beste resultaat?

1. `beste` begint bij het eerste resultaat.
2. De loop bekijkt elk resultaat `r`.
3. Is de kans van `r` groter dan die van `beste`? Dan wordt `r` de nieuwe `beste`.
4. Na de loop is `beste` het resultaat met de hoogste kans. Dat label komt op de pagina.

Het is hetzelfde als in p5.js het grootste getal in een array zoeken.
