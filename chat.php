<?php
require "ai.php";
header("Content-Type: application/json");

// De gegevens die chat.js meestuurt
$invoer = json_decode(file_get_contents("php://input"), true);
$label = $invoer["label"] ?? "niets";
$berichten = $invoer["berichten"] ?? [];

// ===== JOUW SYSTEEMPROMPT =====
$systeem = "Je bent de Afvalcoach.
Je helpt jongeren van 15 tot 20 jaar met afval scheiden.
Antwoord kort (maximaal 3 zinnen), vriendelijk en altijd in het Nederlands, ook als de vraag in een andere taal is.
Praat alleen over afval scheiden. Weiger vriendelijk elke vraag die niet over afval gaat.
Weet je iets niet zeker, zeg dan: 'Dat weet ik niet zeker.' Verzin nooit getallen of feiten.
De gebruiker heeft net een foto gemaakt. Daarop herkende de AI: $label.";
// ==============================

$tekst = vraagAI($systeem, $berichten);

if ($tekst === null) {
  http_response_code(503);
  echo json_encode(["fout" => "Het taalmodel is niet bereikbaar"]);
} else {
  echo json_encode(["tekst" => $tekst]);
}
