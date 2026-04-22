<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

function send_json(int $statusCode, array $payload): void
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_json(405, [
        'status' => 'error',
        'message' => 'Metoda invalida. Folositi POST.'
    ]);
}

$studentName = trim((string)($_POST['student_name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$analysisType = trim((string)($_POST['analysis_type'] ?? ''));
$inputText = trim((string)($_POST['input_text'] ?? ''));
$nlpResultsJson = trim((string)($_POST['nlp_results'] ?? ''));
$allowedTypes = ['sentiment', 'tokenizare', 'entitati'];

if (mb_strlen($studentName) < 3 || mb_strlen($studentName) > 100) {
    send_json(400, [
        'status' => 'error',
        'message' => 'Numele trebuie sa aiba intre 3 si 100 de caractere.'
    ]);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 120) {
    send_json(400, [
        'status' => 'error',
        'message' => 'Adresa de email nu este valida.'
    ]);
}

if (!in_array($analysisType, $allowedTypes, true)) {
    send_json(400, [
        'status' => 'error',
        'message' => 'Tipul de analiza selectat este invalid.'
    ]);
}

if (mb_strlen($inputText) < 10 || mb_strlen($inputText) > 5000) {
    send_json(400, [
        'status' => 'error',
        'message' => 'Textul trebuie sa aiba intre 10 si 5000 de caractere.'
    ]);
}

// Decodare NLP results
$nlpResults = [];
if (!empty($nlpResultsJson)) {
    $nlpResults = json_decode($nlpResultsJson, true);
    if ($nlpResults === null) {
        send_json(400, [
            'status' => 'error',
            'message' => 'Rezultatele NLP nu sunt valide.'
        ]);
    }
}

$baseDir = dirname(__DIR__);
$dataDir = $baseDir . DIRECTORY_SEPARATOR . 'data';
$csvPath = $dataDir . DIRECTORY_SEPARATOR . 'submissions.csv';

if (!is_dir($dataDir) && !mkdir($dataDir, 0777, true) && !is_dir($dataDir)) {
    send_json(500, [
        'status' => 'error',
        'message' => 'Nu s-a putut crea directorul de stocare.'
    ]);
}

$isNewFile = !file_exists($csvPath);
$fileHandle = fopen($csvPath, 'ab');
if ($fileHandle === false) {
    send_json(500, [
        'status' => 'error',
        'message' => 'Nu s-a putut deschide fisierul de stocare.'
    ]);
}

if (!flock($fileHandle, LOCK_EX)) {
    fclose($fileHandle);
    send_json(500, [
        'status' => 'error',
        'message' => 'Nu s-a putut bloca fisierul pentru scriere.'
    ]);
}

// Header fix pentru toate tipurile de analiză, pentru a păstra CSV-ul consistent.
$headerRow = [
    'timestamp',
    'student_name',
    'email',
    'analysis_type',
    'input_text',
    'sentiment',
    'positive_count',
    'negative_count',
    'sentiment_score_percent',
    'total_words',
    'unique_words',
    'top_tokens',
    'total_entities',
    'top_entities'
];

if ($isNewFile) {
    fputcsv($fileHandle, $headerRow);
}

$timestamp = date('c');
$dataRow = [
    $timestamp,
    $studentName,
    $email,
    $analysisType,
    $inputText,
    $nlpResults['sentiment'] ?? '',
    $nlpResults['positiveCount'] ?? '',
    $nlpResults['negativeCount'] ?? '',
    $nlpResults['scorePercent'] ?? '',
    $nlpResults['totalWords'] ?? '',
    $nlpResults['uniqueWords'] ?? '',
    implode('; ', $nlpResults['topTokens'] ?? []),
    $nlpResults['totalEntities'] ?? '',
    implode('; ', $nlpResults['topEntities'] ?? [])
];

$writeOk = fputcsv($fileHandle, $dataRow);

flock($fileHandle, LOCK_UN);
fclose($fileHandle);

if ($writeOk === false) {
    send_json(500, [
        'status' => 'error',
        'message' => 'A aparut o eroare la salvare.'
    ]);
}

send_json(200, [
    'status' => 'success',
    'message' => '✓ Analiza NLP a fost salvată cu succes!',
    'submission' => [
        'timestamp' => $timestamp,
        'student_name' => $studentName,
        'email' => $email,
        'analysis_type' => $analysisType,
        'nlp_results' => $nlpResults
    ]
]);
