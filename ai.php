<?php
// Stuurt een systeemprompt en een gesprek naar Ollama
// en geeft het antwoord terug (of null als het niet lukt).
function vraagAI($systeem, $berichten) {
  $url = "http://host.docker.internal:11434/api/chat";
  $data = [
    "model" => "llama3.2",
    "stream" => false,
    "messages" => array_merge(
      [["role" => "system", "content" => $systeem]],
      $berichten
    )
  ];

  $ch = curl_init($url);
  curl_setopt($ch, CURLOPT_POST, true);
  curl_setopt($ch, CURLOPT_HTTPHEADER, ["Content-Type: application/json"]);
  curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_TIMEOUT, 120);
  $antwoord = curl_exec($ch);
  $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);

  if ($antwoord === false || $status !== 200) {
    return null;
  }
  $json = json_decode($antwoord, true);
  return $json["message"]["content"] ?? null;
}
