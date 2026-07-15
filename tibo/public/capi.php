<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

$PIXEL_ID = '1564165198089440';
$ACCESS_TOKEN = 'EAAT4adeGCTwBPZCrQsAanFO4Uk6jEWBmqSzpQJwSpXGzyH6noLHRQ8Jo0UBRJXEUTK1YRYuYVVmwOZAJZANys3mWHzTDEta1YWgQ2pmJasF2zQBjdlZCNF5tPCmkrSd1xIv6sUUzBKtL1ocfLTt8e9mgMZBrOVv9V0lLEiYivSOTZAQU1R19NuWVeIwyoau2jpXgZDZD';

$input = file_get_contents('php://input');
$data = json_decode($input, true);

$event_time = time();
$client_ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? null;
if ($client_ip && strpos($client_ip, ',') !== false) {
  $client_ip = explode(',', $client_ip)[0];
}
$client_ua = $_SERVER['HTTP_USER_AGENT'] ?? null;
$fbp = $_COOKIE['_fbp'] ?? null;
$fbc = $_COOKIE['_fbc'] ?? null;

function normalize_ma_phone($phone) {
  if (!is_string($phone) || $phone === '') return null;
  $digits = preg_replace('/\D+/', '', $phone);
  if (strpos($digits, '00212') === 0) $digits = substr($digits, 2);
  if (strpos($digits, '212') === 0) return $digits;
  if (strpos($digits, '0') === 0) return '212' . substr($digits, 1);
  if (strlen($digits) >= 9 && strlen($digits) <= 10) return '212' . ltrim($digits, '0');
  return $digits ?: null;
}

// Support batch: "events" (sinon fallback unitaire)
$events_input = (isset($data['events']) && is_array($data['events']) && count($data['events']) > 0) ? $data['events'] : null;
if (!$events_input) {
  $event_name = isset($data['event_name']) ? $data['event_name'] : 'PageView';
  $event_id = isset($data['event_id']) ? $data['event_id'] : (string)(time() . '-' . mt_rand());
  $event_source_url = isset($data['event_source_url']) ? $data['event_source_url'] : '';
  $incoming_user_data = isset($data['user_data']) && is_array($data['user_data']) ? $data['user_data'] : [];
  $custom_data = isset($data['custom_data']) && is_array($data['custom_data']) ? $data['custom_data'] : [];
  $events_input = [[
    'event_name' => $event_name,
    'event_id' => $event_id,
    'event_source_url' => $event_source_url,
    'user_data' => $incoming_user_data,
    'custom_data' => $custom_data,
  ]];
}

$payload_events = [];
foreach ($events_input as $ev) {
  $ev_name = isset($ev['event_name']) ? $ev['event_name'] : 'PageView';
  $ev_id = isset($ev['event_id']) ? $ev['event_id'] : (string)(time() . '-' . mt_rand());
  $ev_source_url = isset($ev['event_source_url']) ? $ev['event_source_url'] : '';
  $ev_time = isset($ev['event_time']) ? intval($ev['event_time']) : $event_time;
  $action_source = isset($ev['action_source']) ? $ev['action_source'] : 'website';
  $incoming_user_data = isset($ev['user_data']) && is_array($ev['user_data']) ? $ev['user_data'] : [];
  $custom_data = isset($ev['custom_data']) && is_array($ev['custom_data']) ? $ev['custom_data'] : [];

  $ph_hashed = null;
  if (isset($incoming_user_data['ph'])) {
    $normalized = normalize_ma_phone($incoming_user_data['ph']);
    if (!empty($normalized)) $ph_hashed = hash('sha256', strtolower($normalized));
  }

  // UA/fbp/fbc overrides depuis le front si fournis
  $ua_override = isset($incoming_user_data['client_user_agent']) ? $incoming_user_data['client_user_agent'] : null;
  $fbp_override = isset($incoming_user_data['fbp']) ? $incoming_user_data['fbp'] : $fbp;

  $ev_fbc = isset($incoming_user_data['fbc']) ? $incoming_user_data['fbc'] : $fbc;
  if (!$ev_fbc && !empty($ev_source_url)) {
    $parsed = parse_url($ev_source_url);
    if (!empty($parsed['query'])) {
      parse_str($parsed['query'], $qs);
      if (!empty($qs['fbclid'])) {
        $ev_fbc = 'fb.1.' . time() . '.' . $qs['fbclid'];
      }
    }
  }

  $payload_events[] = [
    'event_name' => $ev_name,
    'event_time' => $ev_time,
    'action_source' => $action_source,
    'event_source_url' => $ev_source_url,
    'event_id' => $ev_id,
    'user_data' => array_filter([
      'client_ip_address' => $client_ip,
      'client_user_agent' => $ua_override ?: $client_ua,
      'fbp' => $fbp_override,
      'fbc' => $ev_fbc,
      'ph' => $ph_hashed,
    ]),
    'custom_data' => $custom_data,
  ];
}

$payload = ['data' => $payload_events];

$url = 'https://graph.facebook.com/v20.0/' . $PIXEL_ID . '/events?access_token=' . urlencode($ACCESS_TOKEN);
$ch = curl_init($url);
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);

$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);

if ($response === false) {
  $error = curl_error($ch);
  curl_close($ch);
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => $error]);
  exit;
}

curl_close($ch);
http_response_code($http_code);
echo $response;