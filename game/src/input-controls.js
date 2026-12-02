// input-controls.js — keyboard-first play with mouse buttons as backup.
// A–Z types into the giant slot, Backspace erases, Enter guesses (or
// starts / restarts from the overlays), H buys the first-letter hint.
"use strict";

function typeLetter(letter) {
  if (!game || game.phase !== "playing") return;
  if (game.typed.length >= currentPair().word.length) return;
  // A hinted first letter is locked in place.
  game.typed += letter;
  game.feedback = "";
  renderBoard();
}

function eraseLetter() {
  if (!game || game.phase !== "playing") return;
  var floor = game.hintUsed ? 1 : 0;
  if (game.typed.length > floor) game.typed = game.typed.slice(0, -1);
  renderBoard();
}

function onKeyDown(event) {
  if (!game) return;
  if (game.phase === "title" || game.phase === "over") {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); startRun(); renderBoard(); }
    return;
  }
  if (event.key === "Enter") { submitGuess(); return; }
  if (event.key === "Backspace") { event.preventDefault(); eraseLetter(); return; }
  if (/^[a-zA-Z]$/.test(event.key)) {
    var letter = event.key.toUpperCase();
    // H doubles as the hint key only while the slot is still empty,
    // so words containing H stay typeable once guessing has begun.
    if (letter === "H" && game.typed.length === 0 && !game.hintUsed) { useHint(); return; }
    typeLetter(letter);
  }
}

function bindControls() {
  document.addEventListener("keydown", onKeyDown);
  el("btn-start").addEventListener("click", function () { startRun(); renderBoard(); });
  el("btn-again").addEventListener("click", function () { startRun(); renderBoard(); });
  el("btn-enter").addEventListener("click", submitGuess);
  el("btn-hint").addEventListener("click", useHint);
  el("btn-skip").addEventListener("click", skipPair);
}
