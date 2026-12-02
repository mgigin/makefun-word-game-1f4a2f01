// render-board.js — paints the whole board from game state: HUD stats,
// twist banner, the two colliding clue cards, the giant letter slot,
// solved-words rail, timer bar, and the title / end overlays.
"use strict";

function el(id) { return document.getElementById(id); }

function renderBoard() {
  if (!game) return;
  var pair = currentPair();

  // HUD stats across the top.
  el("hud-score").textContent = game.score.toLocaleString("en-US");
  el("hud-streak").textContent = "×" + game.streak;
  el("hud-lives").textContent =
    "♥".repeat(Math.max(0, game.lives)) + "♡".repeat(Math.max(0, STARTING_LIVES - game.lives));
  el("hud-round").textContent =
    Math.min(game.round + 1, PAIRS_PER_RUN) + " / " + PAIRS_PER_RUN;

  renderBanner(pair);
  renderClueCards(pair);
  renderLetterSlot(pair);
  renderSolvedRail();
  renderTimer();
  renderOverlays();
}

// The twist banner doubles as the crisis clock in the last seconds.
function renderBanner(pair) {
  var banner = el("banner");
  var secs = Math.max(0, Math.ceil(game.timeLeft));
  if (game.phase === "reveal" && game.slotMood === "right") {
    banner.textContent = pair.word + "!  " + pair.lives[0].clue.toUpperCase() +
      "  +  " + pair.lives[1].clue.toUpperCase();
    banner.className = "good";
  } else if (game.phase === "reveal") {
    banner.textContent = "IT WAS " + pair.word + " — ONE WORD, TWO LIVES!";
    banner.className = "";
  } else if (secs <= 8 && game.phase === "playing") {
    banner.textContent = "2 MEANINGS · 1 WORD · " + secs + " SECONDS LEFT!";
    banner.className = "";
  } else {
    banner.textContent = "2 MEANINGS · 1 WORD · " + secs + " SECONDS!";
    banner.className = "calm";
  }
}

function renderClueCards(pair) {
  el("icon-left").textContent = pair.lives[0].icon;
  el("clue-left").textContent = pair.lives[0].clue;
  el("example-left").textContent = pair.lives[0].example;
  el("icon-right").textContent = pair.lives[1].icon;
  el("clue-right").textContent = pair.lives[1].clue;
  el("example-right").textContent = pair.lives[1].example;
  var glow = game.phase === "reveal" && game.slotMood === "right";
  el("card-left").className = "clue-card" + (glow ? " correct" : "");
  el("card-right").className = "clue-card" + (glow ? " correct" : "");
}

// Giant tiles: typed letters, a blinking cursor tile, dashed empties.
function renderLetterSlot(pair) {
  var slot = el("slot");
  slot.innerHTML = "";
  for (var i = 0; i < pair.word.length; i++) {
    var tile = document.createElement("div");
    var letter = game.typed.charAt(i);
    tile.className = "tile";
    if (letter) {
      tile.textContent = letter;
      if (game.slotMood === "right") tile.className += " right";
      else if (game.slotMood === "wrong") tile.className += " wrong";
      else if (i === 0 && game.hintUsed) tile.className += " hinted";
    } else {
      tile.textContent = "·";
      tile.className += " empty";
      if (i === game.typed.length && game.phase === "playing") tile.className += " cursor";
    }
    slot.appendChild(tile);
  }
  el("feedback").textContent = game.feedback;
}

// Left rail: every solved word with its points, dashed slots for the rest.
function renderSolvedRail() {
  var list = el("solved-list");
  list.innerHTML = "";
  for (var i = 0; i < PAIRS_PER_RUN; i++) {
    var chip = document.createElement("div");
    var entry = game.solved[i];
    if (entry) {
      chip.className = "solved-chip";
      chip.innerHTML = "<span>✓ " + entry.word + "</span><span>+" + entry.points + "</span>";
    } else {
      chip.className = "solved-chip empty";
      chip.innerHTML = "<span>" + (i + 1) + ".</span><span>·····</span>";
    }
    list.appendChild(chip);
  }
}

function renderTimer() {
  var secs = Math.max(0, Math.ceil(game.timeLeft));
  var danger = secs <= 8 && game.phase === "playing";
  el("timer-num").textContent = secs + "s";
  el("timer-num").className = danger ? "danger" : "";
  var fill = el("timer-fill");
  fill.style.width = Math.max(0, Math.min(100, game.timeLeft / SECONDS_PER_PAIR * 100)) + "%";
  fill.className = danger ? "danger" : "";
}

function renderOverlays() {
  el("title-screen").className = "overlay" + (game.phase === "title" ? "" : " hidden");
  var end = el("end-screen");
  if (game.phase !== "over") { end.className = "overlay hidden"; return; }
  end.className = "overlay";
  var won = game.solved.length === PAIRS_PER_RUN;
  el("end-title").textContent = won ? "DOUBLE-LIFE CHAMPION!" : "OUT OF LIVES!";
  el("end-subtitle").textContent = won
    ? "ALL 10 PAIRS SOLVED — EVERY WORD LIVED TWICE"
    : game.solved.length + " / 10 PAIRS SOLVED";
  el("end-score").textContent = "SCORE " + game.score.toLocaleString("en-US");
  el("end-detail").innerHTML =
    "Best streak <b>×" + game.bestStreak + "</b> · lives left <b>" +
    Math.max(0, game.lives) + " ♥</b>" +
    (game.missed.length ? " · the ones that got away: <b>" + game.missed.join(", ") + "</b>" : " · flawless run!");
  var words = el("end-words");
  words.innerHTML = "";
  game.solved.forEach(function (entry) {
    var chip = document.createElement("div");
    chip.className = "chip";
    chip.textContent = "✓ " + entry.word + " +" + entry.points;
    words.appendChild(chip);
  });
  game.missed.forEach(function (word) {
    var chip = document.createElement("div");
    chip.className = "chip missed";
    chip.textContent = "✗ " + word;
    words.appendChild(chip);
  });
}
