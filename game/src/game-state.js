// game-state.js — run state and rules for ONE WORD, TWO LIVES.
// Ten homonym pairs, 25 seconds each, three lives. A solve scores
// 100 + 4 per second left + 25 per streak step; a first-letter hint
// costs 30; a wrong guess, a skip, or a timeout costs one life.
"use strict";

var PAIRS_PER_RUN = 10;
var SECONDS_PER_PAIR = 25;
var STARTING_LIVES = 3;
var HINT_COST = 30;

var game = null;

function newGame() {
  return {
    phase: "title",            // title | playing | reveal | over
    pairs: dealPairs(PAIRS_PER_RUN),
    round: 0,                  // index into pairs
    score: 0,
    streak: 0,
    bestStreak: 0,
    lives: STARTING_LIVES,
    typed: "",                 // letters in the giant slot
    hintUsed: false,
    timeLeft: SECONDS_PER_PAIR,
    solved: [],                // { word, points } in solve order
    missed: [],                // words that cost a life
    feedback: "",
    bannerMode: "calm",        // calm | danger | good
    slotMood: "normal",        // normal | wrong | right
    revealUntil: 0             // timestamp when the reveal ends
  };
}

function currentPair() {
  return game.pairs[Math.min(game.round, game.pairs.length - 1)];
}

// Points a solve right now would earn, before the hint debt.
function solvePoints() {
  return 100 + Math.ceil(game.timeLeft) * 4 + game.streak * 25;
}

function startRun() {
  var pairs = game ? game.pairs : null;
  game = newGame();
  if (pairs && game.phase === "title") { /* keep the fresh deal */ }
  game.phase = "playing";
  beginRound();
}

function beginRound() {
  game.typed = "";
  game.hintUsed = false;
  game.timeLeft = SECONDS_PER_PAIR;
  game.feedback = "";
  game.slotMood = "normal";
  game.bannerMode = "calm";
}

// Reveal the first letter into the slot for HINT_COST points, once.
function useHint() {
  if (!game || game.phase !== "playing" || game.hintUsed) return;
  game.hintUsed = true;
  game.score = Math.max(0, game.score - HINT_COST);
  var first = currentPair().word.charAt(0);
  game.typed = first + game.typed.slice(1);
  game.feedback = "HINT: it starts with " + first + "  (−" + HINT_COST + " pts)";
  renderBoard();
}

// Judge the typed guess: exact word solves, anything else costs a life.
function submitGuess() {
  if (!game || game.phase !== "playing") return;
  var pair = currentPair();
  if (game.typed.length < pair.word.length) {
    game.feedback = "Fill all " + pair.word.length + " letters first!";
    renderBoard();
    return;
  }
  if (game.typed === pair.word) {
    var points = solvePoints();
    game.score += points;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.solved.push({ word: pair.word, points: points });
    game.slotMood = "right";
    game.bannerMode = "good";
    game.feedback = pair.word + "!  +" + points + " pts — both lives fit!";
    game.phase = "reveal";
    game.revealUntil = Date.now() + 1500;
  } else {
    loseLife("“" + game.typed + "” fits neither life!");
  }
  renderBoard();
}

// Skip counts as a miss: the word is revealed and a life is spent.
function skipPair() {
  if (!game || game.phase !== "playing") return;
  loseLife("Skipped!");
  renderBoard();
}

function timeoutPair() {
  if (!game || game.phase !== "playing") return;
  loseLife("Time's up!");
  renderBoard();
}

// Shared miss path: reveal the answer big, drop a life and the streak.
function loseLife(reason) {
  var pair = currentPair();
  game.lives -= 1;
  game.streak = 0;
  game.missed.push(pair.word);
  game.typed = pair.word;
  game.slotMood = "wrong";
  game.bannerMode = "danger";
  game.feedback = reason + "  It was " + pair.word + " — " +
    pair.lives[0].clue + " + " + pair.lives[1].clue + ".";
  game.phase = "reveal";
  game.revealUntil = Date.now() + 1900;
}

// After a reveal: next pair, or the end screen on 10 solved / 0 lives.
function advanceAfterReveal() {
  game.round += 1;
  if (game.lives <= 0 || game.round >= game.pairs.length) {
    game.phase = "over";
  } else {
    game.phase = "playing";
    beginRound();
  }
  renderBoard();
}
