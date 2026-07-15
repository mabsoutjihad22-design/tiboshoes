<?php
// Autoriser CORS simple
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

// Récupérer le payload JSON
$raw = file_get_contents("php://input");
$payload = json_decode($raw, true);
$message = isset($payload['message']) ? $payload['message'] : '';
$recipients = isset($payload['recipients']) ? $payload['recipients'] : [];

if (!$message || !is_array($recipients) || count($recipients) === 0) {
  http_response_code(400);
  echo json_encode(['error' => 'Payload invalide']);
  exit;
}

// Configurez ces variables (idéalement via variables d’environnement du serveur)
$token = getenv('WHATSAPP_TOKEN') ?: 'EAAS5jaZANOFIBPzm3x2NiHQU02UAP2hoJZCFu5oOr6e7HyIUgzVZC1QEo986wbNeToBQfKG5YfHdLSikVGHBcH6zfKX0ghKIol1ju5sZBnZB5CLN57Jie0865bQ3HWaKBtpoGZAORhku2x3Ol5x594y2cVH2OJtylRuxjpCLc1fiRZBLg9Y9zmuvFby1EWfqPBstgZDZD';
$phoneNumberId = getenv('WHATSAPP_PHONE_NUMBER_ID') ?: '8542100441117545';

// Endpoint Graph API WhatsApp Cloud
$endpoint = "https://graph.facebook.com/v17.0/{$phoneNumberId}/messages";

$results = [];
foreach ($recipients as $to) {
  // Le numéro doit être en format international sans '+', ex: 2126XXXXXXX
  $data = [
    "messaging_product" => "whatsapp",
    "to" => $to,
    "type" => "text",
    "text" => [ "body" => $message ],
  ];

  $ch = curl_init($endpoint);
  curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Authorization: Bearer {$token}",
    "Content-Type: application/json",
  ]);
  curl_setopt($ch, CURLOPT_POST, true);
  curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

  $response = curl_exec($ch);
  $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  $error  = curl_error($ch);
  curl_close($ch);

  $results[] = [
    "to" => $to,
    "status" => $status,
    "response" => $response,
    "error" => $error,
  ];
}

header("Content-Type: application/json");
echo json_encode(["results" => $results]);