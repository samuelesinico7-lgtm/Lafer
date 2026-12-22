<?php
// Impostazioni del modulo di contatto. È l'unico file da modificare in pubblicazione.
return [
    // Casella che riceve le richieste.
    'destinatario' => getenv('LAFER_FORM_TO') ?: 'lafer@lafer.com',
    // Mittente tecnico: deve appartenere a un dominio autorizzato a spedire da questo server (SPF/DKIM).
    'mittente' => getenv('LAFER_FORM_FROM') ?: 'sito@lafer.com',
    // Richieste accettate dallo stesso indirizzo IP ogni dieci minuti.
    'limite' => 5,
];
