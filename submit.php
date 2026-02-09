<?php
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  http_response_code(405);
  echo json_encode(["ok" => false, "message" => "Method not allowed"]);
  exit;
}

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!$data || !isset($data["workshopId"], $data["levelId"], $data["extraId"])) {
  http_response_code(400);
  echo json_encode(["ok" => false, "message" => "Invalid payload"]);
  exit;
}

$line = json_encode([
  "workshopId" => $data["workshopId"],
  "levelId" => $data["levelId"],
  "extraId" => $data["extraId"],
  "school" => $data["school"] ?? "",
  "createdAt" => date("c"),
]);

file_put_contents("inschrijvingen.log", $line . PHP_EOL, FILE_APPEND);

echo json_encode(["ok" => true]);
