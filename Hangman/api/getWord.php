<?php
// Stellt eine Verbindung zur Datenbank her, indem das Verbindungs-Skript eingebunden wird
require '../db/db_connect.php';

// Führt eine SQL-Abfrage aus, um ein zufälliges Wort aus der Tabelle "words" auszuwählen
// RAND() sortiert die Tabelle zufällig, LIMIT 1 begrenzt das Ergebnis auf einen Eintrag
$stmt = $pdo->query("SELECT word FROM words ORDER BY RAND() LIMIT 1");

// Gibt das Ergebnis als JSON zurück (z.B. {"word":"Zug"})
// fetch() holt den ersten Datensatz (assoziativ), json_encode() wandelt ihn in JSON um
echo json_encode($stmt->fetch());
