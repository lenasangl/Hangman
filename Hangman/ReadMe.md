[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/e-PTDiU6)
# 🕹️ HANGMAN – JavaScript & PHP Projekt

Willkommen zur Hausaufgabe! In diesem Projekt geht es darum, ein klassisches Hangman-Spiel mit JavaScript, PHP und Datenbankanbindung fertigzustellen, Fehler zu finden und kreativ zu erweitern.

## 🎯 Ziel des Projekts

Das Spiel soll:
- ein zufälliges Wort aus einer Datenbank holen,
- es im Browser mit JavaScript anzeigen,
- Buchstabenraten ermöglichen,
- das Galgenmännchen zeichnen,
- und neue Wörter per Formular zur Datenbank hinzufügen.

## 🔍 Was du tun musst

### 💡 Aufgabenüberblick

- [ ] **Fehler finden & beheben**
    - In folgenden Dateien wurden absichtlich **Fehler eingebaut**:
        - `script.js` – 5 Fehler
        - `addword.js` – 3 Fehler

- [ ] **Spiel testen & kreativ erweitern**
    - Mindestens **eine sinnvolle Erweiterung** umsetzen:
        - z.B. Timer, Punktestand, Schwierigkeitslevel, Animation, Sound, Emoji-Reaktionen …
        - ACHTUNG: wenn du die Erweiterung Restart-Button wählst musst du eine zweite Erweiterung dazu nehmen!

    | Idee                | Beschreibung                                               | Tipp (JS Methoden)                      |
    |---------------------|------------------------------------------------------------|-----------------------------------------|
    | ⏱️ Countdown-Timer   | Wenn Timer abläuft → Game Over                              | `setInterval`, `clearInterval`          |
    | 💾 Wort-Historie     | Anzeige bereits erratener/falscher Buchstaben              | Arrays, `join()`, DOM-Manipulation      |
    | 🔤 Schwierigkeitsstufen | z.B. Wortlänge oder Anzahl Versuche                      | Bedingungen (`if`), Wordfilter, Arrays  |
    | 🔁 Restart-Button    | Spiel neu starten                                          | Button-Event, `location.reload()`       |
    | ✍️ Statistiken speichern | Anzahl gewonnener/verlorener Spiele im LocalStorage        | `localStorage.setItem/getItem`          |
    | 🎨 Animation         | Bei Game Over kleines Emoji oder Effekt anzeigen           | CSS-Klassen, `classList.add`, `setTimeout` |

- [ ] **Code verbessern**
    - Nutze sinnvolle Variablennamen, Kommentare und Struktur.
    - Achte auf Lesbarkeit, saubere Einrückungen und effiziente Logik.

- [ ] **Reflexion beantworten**
    - Beantworte die drei Fragen (siehe unten) im Kommentarblock als eigenes `.txt`-File oder `.md`-File.

## 🛠️ Technische Hinweise

- HTML, CSS, JavaScript (Frontend)
- PHP + MySQL (Backend)
- Kommunikation via `fetch()` und JSON
- Datenbank enthält eine Tabelle `words(word)`

## 📊 Bewertung (100 Punkte)

| Kriterium                     | Punkte |
|-------------------------------|--------|
| 🔧 Fehlerbehebung             | 30     |
| 💡 Erweiterung (mind. eine)   | 30     |
| ✍️ Codequalität & Kommentare  | 20     |
| 🤔 Reflexion                  | 10     |
| 🌟 Bonus für originelle Ideen | +10    |

## ✍️ Reflexionsfragen (alle 3 beantworten)

1. Welchen Teil des Codes hast du nicht sofort verstanden? Warum?
2. Welche Erweiterung hast du umgesetzt – und was war dabei technisch die größte Herausforderung?
3. Was würdest du beim nächsten Mal anders machen?

---

Viel Erfolg – und nicht vergessen: Kreativität und saubere Logik zählen!
