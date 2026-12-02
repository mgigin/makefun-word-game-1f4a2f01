// main.js — bootstrap and the clock. Deals a run behind the title
// screen, ticks the 25-second pair timer, ends reveals, and honours
// ?shot=cover|title|play|end for staged screenshots (clock frozen).
"use strict";

var lastTick = Date.now();

function tick() {
  var now = Date.now();
  var dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (game && !window.SHOT_MODE) {
    if (game.phase === "playing") {
      game.timeLeft -= dt;
      if (game.timeLeft <= 0) {
        game.timeLeft = 0;
        timeoutPair();
      } else {
        renderTimer();
        renderBanner(currentPair());
      }
    } else if (game.phase === "reveal" && now >= game.revealUntil) {
      advanceAfterReveal();
    }
  }
  requestAnimationFrame(tick);
}

function boot() {
  game = newGame();
  bindControls();
  var shot = new URLSearchParams(window.location.search).get("shot");
  if (!shot || !applyShotState(shot)) renderBoard();
  requestAnimationFrame(tick);
}

boot();
