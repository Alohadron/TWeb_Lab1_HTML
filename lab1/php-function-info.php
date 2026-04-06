<?php
header('Content-Type: application/json; charset=utf-8');

$functionData = [
  'strlen' => [
    'name' => 'strlen',
    'description' => 'Returneaza lungimea unui string.',
    'syntax' => 'strlen(string $string): int',
    'parameters' => '$string - textul pentru care se calculeaza lungimea.',
    'returns' => 'Numarul de caractere din string.',
    'example' => 'strlen("Salut") // 5',
  ],
  'str_word_count' => [
    'name' => 'str_word_count',
    'description' => 'Numara cuvintele dintr-un string.',
    'syntax' => 'str_word_count(string $string, int $format = 0): mixed',
    'parameters' => '$string - textul analizat; $format - formatul rezultatului.',
    'returns' => 'Numarul de cuvinte sau un array, in functie de format.',
    'example' => 'str_word_count("Ana are mere") // 3',
  ],
  'strtoupper' => [
    'name' => 'strtoupper',
    'description' => 'Transforma literele in majuscule.',
    'syntax' => 'strtoupper(string $string): string',
    'parameters' => '$string - textul de convertit.',
    'returns' => 'String-ul convertit in uppercase.',
    'example' => 'strtoupper("php") // "PHP"',
  ],
  'strtolower' => [
    'name' => 'strtolower',
    'description' => 'Transforma literele in minuscule.',
    'syntax' => 'strtolower(string $string): string',
    'parameters' => '$string - textul de convertit.',
    'returns' => 'String-ul convertit in lowercase.',
    'example' => 'strtolower("Salut") // "salut"',
  ],
  'substr' => [
    'name' => 'substr',
    'description' => 'Extrage o portiune dintr-un string.',
    'syntax' => 'substr(string $string, int $offset, ?int $length = null): string',
    'parameters' => '$string - textul sursa; $offset - pozitia de start; $length - lungimea.',
    'returns' => 'Subsirul extras.',
    'example' => 'substr("Programare", 0, 4) // "Prog"',
  ],
  'strpos' => [
    'name' => 'strpos',
    'description' => 'Gaseste pozitia primei aparitii a unui subsir.',
    'syntax' => 'strpos(string $haystack, string $needle): int|false',
    'parameters' => '$haystack - textul principal; $needle - textul cautat.',
    'returns' => 'Pozitia subsirului sau false daca nu este gasit.',
    'example' => 'strpos("laborator", "rat") // 4',
  ],
  'trim' => [
    'name' => 'trim',
    'description' => 'Elimina spatiile de la inceputul si sfarsitul stringului.',
    'syntax' => 'trim(string $string, string $characters = " \\n\\r\\t\\v\\0"): string',
    'parameters' => '$string - textul de curatat.',
    'returns' => 'String-ul fara spatii inutile la margini.',
    'example' => 'trim("  text  ") // "text"',
  ],
  'explode' => [
    'name' => 'explode',
    'description' => 'Imparte un string intr-un array folosind un delimitator.',
    'syntax' => 'explode(string $separator, string $string, int $limit = PHP_INT_MAX): array',
    'parameters' => '$separator - delimitator; $string - textul sursa.',
    'returns' => 'Array cu parti din string.',
    'example' => 'explode(",", "a,b,c") // ["a", "b", "c"]',
  ],
  'implode' => [
    'name' => 'implode',
    'description' => 'Uneste elementele unui array intr-un string.',
    'syntax' => 'implode(string $separator, array $array): string',
    'parameters' => '$separator - delimitatorul dintre elemente; $array - lista.',
    'returns' => 'String-ul rezultat.',
    'example' => 'implode("-", ["2026", "04", "06"]) // "2026-04-06"',
  ],
  'array_unique' => [
    'name' => 'array_unique',
    'description' => 'Elimina valorile duplicate dintr-un array.',
    'syntax' => 'array_unique(array $array, int $flags = SORT_STRING): array',
    'parameters' => '$array - lista initiala.',
    'returns' => 'Array fara duplicate.',
    'example' => 'array_unique([1,1,2,3,3]) // [1,2,3]',
  ],
  'array_merge' => [
    'name' => 'array_merge',
    'description' => 'Combină unul sau mai multe array-uri.',
    'syntax' => 'array_merge(array ...$arrays): array',
    'parameters' => '$arrays - array-urile care trebuie unite.',
    'returns' => 'Array-ul rezultat prin unire.',
    'example' => 'array_merge([1,2], [3,4]) // [1,2,3,4]',
  ],
  'count' => [
    'name' => 'count',
    'description' => 'Numara elementele dintr-un array sau obiect Countable.',
    'syntax' => 'count(Countable|array $value, int $mode = COUNT_NORMAL): int',
    'parameters' => '$value - array-ul sau obiectul numarat.',
    'returns' => 'Numarul de elemente.',
    'example' => 'count(["a", "b", "c"]) // 3',
  ],
];

$fn = isset($_GET['fn']) ? trim($_GET['fn']) : '';

if ($fn === '') {
  http_response_code(400);
  echo json_encode([
    'success' => false,
    'message' => 'Lipseste parametrul fn.'
  ], JSON_UNESCAPED_UNICODE);
  exit;
}

if (!array_key_exists($fn, $functionData)) {
  http_response_code(404);
  echo json_encode([
    'success' => false,
    'message' => 'Functia solicitata nu exista in lista.'
  ], JSON_UNESCAPED_UNICODE);
  exit;
}

echo json_encode([
  'success' => true,
  'data' => $functionData[$fn]
], JSON_UNESCAPED_UNICODE);
