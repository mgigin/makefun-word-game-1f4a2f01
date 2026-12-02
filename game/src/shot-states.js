// shot-states.js — ?shot=cover|title|play|end freezes the board in a
// staged, deterministic state for screenshots: the crisis cover (two
// clue cards colliding over a half-typed slot, 7 seconds left), the
// title screen, a green correct-answer reveal, and the champion end.
"use strict";

function pairByWord(word) {
  for (var i = 0; i < WORD_PAIRS.length; i++) {
    if (WORD_PAIRS[i].word === word) return WORD_PAIRS[i];
  }
  return WORD_PAIRS[0];
}

function stagedGame(words) {
  var g = newGame();
  g.pairs = words.map(pairByWord);
  return g;
}

function applyShotState(name) {
  if (name === "title") {
    game = stagedGame(["BANK", "BAT", "CRANE", "SPRING", "MATCH",
                       "WAVE", "PARK", "RING", "LETTER", "WATCH"]);
    game.phase = "title";
  } else if (name === "cover") {
    // Crisis moment: pair 4, BANK half-typed, clock bleeding red.
    game = stagedGame(["WAVE", "RING", "PARK", "BANK", "CRANE",
                       "MATCH", "SPRING", "LETTER", "WATCH", "BAT"]);
    game.phase = "playing";
    game.round = 3;
    game.score = 1240;
    game.streak = 3;
    game.bestStreak = 3;
    game.lives = 2;
    game.typed = "BA";
    game.timeLeft = 7;
    game.solved = [
      { word: "WAVE", points: 188 },
      { word: "RING", points: 214 },
      { word: "PARK", points: 238 }
    ];
    game.missed = ["BAT"];
    game.feedback = "River edge… money vault… one word fits BOTH!";
  } else if (name === "play") {
    // The payoff: both cards lit green, the double life revealed big.
    game = stagedGame(["BANK", "WAVE", "CRANE", "SPRING", "MATCH",
                       "PARK", "RING", "LETTER", "WATCH", "BAT"]);
    game.phase = "reveal";
    game.round = 1;
    game.score = 412;
    game.streak = 2;
    game.bestStreak = 2;
    game.lives = 3;
    game.typed = "WAVE";
    game.timeLeft = 16;
    game.slotMood = "right";
    game.bannerMode = "good";
    game.solved = [
      { word: "BANK", points: 196 },
      { word: "WAVE", points: 216 }
    ];
    game.feedback = "WAVE!  +216 pts — both lives fit!";
    game.revealUntil = Date.now() + 60000;
  } else if (name === "end") {
    game = stagedGame(["BANK", "BAT", "CRANE", "SPRING", "MATCH",
                       "WAVE", "PARK", "RING", "LETTER", "WATCH"]);
    game.phase = "over";
    game.round = 10;
    game.score = 2314;
    game.streak = 10;
    game.bestStreak = 10;
    game.lives = 3;
    game.typed = "WATCH";
    game.timeLeft = 14;
    game.solved = [
      { word: "BANK", points: 196 }, { word: "BAT", points: 188 },
      { word: "CRANE", points: 214 }, { word: "SPRING", points: 232 },
      { word: "MATCH", points: 241 }, { word: "WAVE", points: 216 },
      { word: "PARK", points: 238 }, { word: "RING", points: 252 },
      { word: "LETTER", points: 261 }, { word: "WATCH", points: 276 }
    ];
  } else {
    return false;
  }
  window.SHOT_MODE = true; // main.js freezes the clock in shot states
  renderBoard();
  return true;
}
