// Aktiviert den "Strict Mode" für besseren Fehlercheck (E1 – JS-Grundlagen)
'use strict';

// Globale Variablen zum Spielstatus
let randomWord = '';     // Das zu erratende Wort (E1 – Variablen)
let hiddenWord = '';     // Version mit Unterstrichen (z.B. "_ _ _")
let attempts = 0;        // Zählt Fehlversuche (E1 – Datentypen/Zahlen)

// Variable für richtige und falsche Versuche
const correctGuesses = [];
const wrongGuesses = [];

// Fehler ausgebesser --> ctx definieren vor Verwendung
const canvas = document.getElementById("hangmanCanvas");
const ctx = canvas.getContext("2d");

// async/await: Holt zufälliges Wort von Server (E3 – async/await)
async function startGame() {
    const response = await fetch('api/getWord.php');        // Holt Wort via HTTP-Request (E7 – fetch API)
    const data = await response.json();                     // Antwort parsen als JSON (E4, E6, E7)
    randomWord = data.word;                                 // Wort speichern
    hiddenWord = "_".repeat(randomWord.length);             // Unterstrich-Wort erzeugen (E2 – Strings)
    document.getElementById("word").textContent = hiddenWord; // DOM aktualisieren (E2 – DOM)
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}


// Array mit Funktionen zum Zeichnen der Hangman-Teile // Hier sind keine Fehler!
let hangmanParts = [
    function () { ctx.beginPath(); ctx.moveTo(50, 350); ctx.lineTo(150, 350); ctx.stroke(); }, // Base
    function () { ctx.beginPath(); ctx.moveTo(100, 350); ctx.lineTo(100, 50); ctx.stroke(); }, // Pole
    function () { ctx.beginPath(); ctx.moveTo(100, 50); ctx.lineTo(250, 50); ctx.stroke(); }, // Beam
    function () { ctx.beginPath(); ctx.moveTo(250, 50); ctx.lineTo(250, 100); ctx.stroke(); }, // Rope
    function () { ctx.beginPath(); ctx.arc(250, 130, 30, 0, Math.PI * 2); ctx.stroke(); }, // Head
    function () { ctx.beginPath(); ctx.moveTo(250, 160); ctx.lineTo(250, 270); ctx.stroke(); }, // Body
    function () { ctx.beginPath(); ctx.moveTo(250, 190); ctx.lineTo(200, 150); ctx.stroke(); }, // Left Arm
    function () { ctx.beginPath(); ctx.moveTo(250, 190); ctx.lineTo(300, 150); ctx.stroke(); }, // Right Arm
    function () { ctx.beginPath(); ctx.moveTo(250, 270); ctx.lineTo(200, 320); ctx.stroke(); }, // Left Leg
    function () { ctx.beginPath(); ctx.moveTo(250, 270); ctx.lineTo(300, 320); ctx.stroke(); } // Right Leg
];

/* Ein Event Listener wird dem "Guess" Button hinzugefügt, um die Funktion checkGuess auszulösen. */
document.querySelector('.checkGuess').addEventListener('click', checkGuess);



/* Funktion zum Überprüfen des eingegebenen Buchstabens
   checkGuess überprüft den eingegebenen Buchstaben und aktualisiert das
   versteckte Wort und das Ergebnis entsprechend. */
function checkGuess() {
    const guessInput = document.querySelector("#guessInput");
    const guess = guessInput.value.toLowerCase();
    let result = document.getElementById("result");


    // prüft die Einagabe des Nutzers (Umlaute und ß sind dabei aber erlaubt)
    if (!/^[a-zA-ZäöüÄÖÜß]$/.test(guess)) { // ers werden Buchstaben von a-z (Kleinbuchstaben), von A-Z (Großbuchstaben), Umlaute und ß erlaubt
        alert("Bitte gib genau einen Buchstaben ein!");
        guessInput.value = "";
        guessInput.focus();
        return;
    }

    // gibt dem Nutzer bescheid, dass er einen Buchstaben schon eingegeben hat
    if (correctGuesses.includes(guess) || wrongGuesses.includes(guess)) {
        alert("Diesen Buchstaben hast du schon geraten!");
        guessInput.value = "";
        guessInput.focus();
        return;
    }


    let correctGuess = false;
    let newHiddenWord = "";

    // 🔁 Schleife über alle Buchstaben des Worts (E2 – Schleifen)
    for (let i = 0; i < randomWord.length; i++) {
        let letter = randomWord[i];

        if (letter === guess) {
            newHiddenWord += guess;
            correctGuess = true;
        } else {
            newHiddenWord += hiddenWord[i];
        }
    }

    hiddenWord = newHiddenWord;

    // 🎉 Wenn vollständig erraten → Spielende (E3 – Bedingungen)
    if (hiddenWord === randomWord) {
        result.textContent = "Gratuliere! Sie haben das Wort richtig erraten!<3";
        document.querySelector('.checkGuess').disabled = true;
    } else if (correctGuess) {
        result.textContent = "Sie haben einen Buchstaben richtig erraten!";
        correctGuesses.push(guess);
    } else {
        result.textContent = "Sie haben den Buchstaben falsch erraten! Versuchen Sie es erneut";
        wrongGuesses.push(guess);
        attempts++;         // Fehlerzähler erhöhen
        drawHangman();      // Nächster Galgenteil
    }

    /* Aktualisiere das Wort im HTML mit dem aktuellen versteckten Wort */
    document.getElementById("word").textContent = hiddenWord;

    /* Setze das Eingabefeld zurück */
    document.querySelector("#guessInput").value = "";

    /* Fokussiere das Eingabefeld für den nächsten Tipp */
    document.querySelector("#guessInput").focus();

    /* updated die Anzeige der geratenen Buchstaben*/
    updateGuessedLettersDisplay();

}

/* Funktion zum Zeichnen des Hangman
   drawHangman zeichnet den aktuellen Stand des Hangman, basierend auf der Anzahl der Versuche.
   Zuerst wird der entsprechende Hangman-Teil basierend auf der Anzahl der Versuche gezeichnet.
   Anschließend wird überprüft, ob die maximale Anzahl der Versuche erreicht wurde.
   Wenn dies der Fall ist, wird die Meldung "Game over. The word was: [randomWord]" angezeigt und
   die endGame Funktion aufgerufen, um das Spiel zu beenden. */
function drawHangman() {
   /* Zeichne den Hangman-Teil entsprechend der aktuellen Anzahl der Versuche */
    /* Überprüfe, ob die maximale Anzahl der Versuche erreicht ist */
    if (attempts >= hangmanParts.length + 1) {
        /* Wenn die maximale Anzahl der Versuche erreicht ist, zeige die Meldung "Game over. The word was: [randomWord]" an */
        document.getElementById("result").textContent = "Game Over! Das Wort war: " + randomWord;
        endGame();
    } else {
        /* Zeichne den Hangman-Teil entsprechend der aktuellen Anzahl der Versuche */
        hangmanParts[attempts]();
    }
}

/* Fügt die geratenen Buchstaben hinzu */
function updateGuessedLettersDisplay() {
    document.getElementById('correctGuesses').textContent = correctGuesses.join(', ');
    document.getElementById('wrongGuesses').textContent = wrongGuesses.join(', ');
}

function endGame() {
    /* Das Eingabefeld und der Check-Button werden ausgewählt */
    document.querySelector("#guessInput").disabled = true;
    document.querySelector(".checkGuess").disabled = true;
}

/* Beim Laden der Seite wird das Spiel automatisch gestartet, indem die Funktion startGame aufgerufen wird. */
window.onload = startGame;




document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("DinoMode");

    if (toggleBtn) {
        const updateButtonText = () => {
            toggleBtn.textContent = document.body.classList.contains("dino-mode")
                ? "Zum Standard-Modus wechseln"
                : "🦖Zu Dino-Modus wechseln🦖";
        };

        toggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dino-mode");
            updateButtonText();
        });

        updateButtonText(); // Initialer Text beim Laden
    }
});



/*
5 Fehler:
- const data = await response.JSON(); --> const data = await response.json();
- document.getElementByID("word").textContent = hiddenWord; --> document.getElementById("word").textContent = hiddenWord;
-  for (let i = 0; i < randomWords.length; i++) { -->  for (let i = 0; i < randomWord.length; i++) {
-         attempts--;         // Fehlerzähler erhöhen -->         attempts++;         // Fehlerzähler erhöhen
- const canvas = document.getElementById("hangmanCanvas"); const ctx = canvas.getContext("2d");
*/