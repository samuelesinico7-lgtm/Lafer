<?php
// Riceve il modulo di /contatti/, controlla i dati e li spedisce per e-mail.
declare(strict_types=1);

$conf = require __DIR__ . '/config.php';
$json = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

function rispondi(int $stato, array $dati, bool $json): never
{
    http_response_code($stato);
    if ($json) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($dati, JSON_UNESCAPED_UNICODE);
        exit;
    }
    if ($dati['ok']) {
        header('Location: /contatti/?inviato=1#modulo', true, 303);
        exit;
    }
    header('Content-Type: text/html; charset=utf-8');
    $righe = array_merge([$dati['messaggio'] ?? ''], array_values($dati['errori'] ?? []));
    echo '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Richiesta non inviata</title><body style="font:18px/1.5 system-ui;max-width:36rem;margin:15vh auto;padding:0 1.5rem"><h1>Richiesta non inviata</h1><p>' . implode('</p><p>', array_map('htmlspecialchars', array_filter($righe))) . '</p><p><a href="javascript:history.back()">Torna al modulo</a></p>';
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    rispondi(405, ['ok' => false, 'messaggio' => 'Metodo non ammesso.'], $json);
}

// Solo richieste che partono da questo sito.
$origine = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origine !== '' && parse_url($origine, PHP_URL_HOST) !== parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST)) {
    rispondi(403, ['ok' => false, 'messaggio' => 'Richiesta non ammessa.'], $json);
}

$campo = static function (string $n, int $max, bool $righe = false): string {
    $v = $_POST[$n] ?? '';
    if (!is_string($v) || !mb_check_encoding($v, 'UTF-8')) {
        return '';
    }
    // Niente caratteri di controllo: evita anche l'iniezione di intestazioni.
    $v = preg_replace($righe ? '/[^\P{C}\n\r\t]/u' : '/\p{C}+/u', $righe ? '' : ' ', $v);
    return mb_substr(trim($v), 0, $max);
};

// Trappola per i bot: campo invisibile compilato, o invio in meno di due secondi. Si risponde «ok» senza spedire.
$t = (int) $campo('t', 20);
if ($campo('sito_web', 200) !== '' || ($t > 0 && (int) (microtime(true) * 1000) - $t < 2000)) {
    rispondi(200, ['ok' => true], $json);
}

$motivi = ['informazioni' => 'Informazioni commerciali', 'preventivo' => 'Preventivo', 'fast-one' => 'Assistenza Fast-One', 'visita' => 'Visita in azienda'];
$d = [
    'motivo' => $campo('motivo', 20), 'nome' => $campo('nome', 80), 'cognome' => $campo('cognome', 80), 'azienda' => $campo('azienda', 120),
    'professione' => $campo('professione', 120), 'email' => $campo('email', 160), 'telefono' => $campo('telefono', 40), 'prodotto' => $campo('prodotto', 40),
    'data' => $campo('data', 10), 'orario' => $campo('orario', 20), 'messaggio' => $campo('messaggio', 4000, true),
];
$errori = [];
foreach (['nome', 'cognome', 'azienda', 'messaggio'] as $k) {
    if ($d[$k] === '') {
        $errori[$k] = 'Compila questo campo.';
    }
}
if (!filter_var($d['email'], FILTER_VALIDATE_EMAIL)) {
    $errori['email'] = "Controlla l'indirizzo e-mail.";
}
if ($d['telefono'] !== '' && !preg_match('~^[0-9+()/.\s-]{5,}$~', $d['telefono'])) {
    $errori['telefono'] = 'Usa solo cifre, spazi e il segno +.';
}
if ($d['data'] !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $d['data'])) {
    $errori['data'] = 'Data non valida.';
}
if (!isset($motivi[$d['motivo']])) {
    $errori['motivo'] = 'Scegli un motivo.';
}
if (($_POST['privacy'] ?? '') !== '1') {
    $errori['privacy'] = "Conferma di aver letto l'informativa.";
}
if ($errori) {
    rispondi(422, ['ok' => false, 'messaggio' => 'Controlla i campi segnalati.', 'errori' => $errori], $json);
}

// Limite per indirizzo IP. Si conserva solo un'impronta, per dieci minuti.
$file = sys_get_temp_dir() . '/lafer-modulo-' . hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . __DIR__);
$fh = fopen($file, 'c+');
if ($fh && flock($fh, LOCK_EX)) {
    $volte = array_values(array_filter(array_map('intval', explode(',', (string) stream_get_contents($fh))), static fn (int $x): bool => $x > time() - 600));
    if (count($volte) >= $conf['limite']) {
        rispondi(429, ['ok' => false, 'messaggio' => 'Hai già inviato più richieste. Riprova tra dieci minuti.'], $json);
    }
    $volte[] = time();
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, implode(',', $volte));
    fclose($fh);
}

$etichette = ['nome' => 'Nome', 'cognome' => 'Cognome', 'azienda' => 'Azienda', 'professione' => 'Professione', 'email' => 'E-mail', 'telefono' => 'Telefono', 'prodotto' => 'Prodotto', 'data' => 'Data preferita', 'orario' => 'Orario preferito'];
$corpo = 'Motivo: ' . $motivi[$d['motivo']] . "\n";
foreach ($etichette as $k => $n) {
    if ($d[$k] !== '') {
        $corpo .= "$n: {$d[$k]}\n";
    }
}
$corpo .= "\n" . str_replace("\r\n", "\n", $d['messaggio']) . "\n\nInviato dal modulo di contatto del sito.\n";

mb_internal_encoding('UTF-8');
$ok = mail(
    $conf['destinatario'],
    mb_encode_mimeheader($motivi[$d['motivo']] . ': ' . $d['azienda'], 'UTF-8', 'B'),
    chunk_split(base64_encode($corpo)),
    ['From' => 'Sito Lafer <' . $conf['mittente'] . '>', 'Reply-To' => $d['email'], 'MIME-Version' => '1.0', 'Content-Type' => 'text/plain; charset=UTF-8', 'Content-Transfer-Encoding' => 'base64'],
    '-f' . $conf['mittente'],
);
$ok ? rispondi(200, ['ok' => true], $json) : rispondi(502, ['ok' => false, 'messaggio' => "Il server non è riuscito a spedire la richiesta."], $json);
