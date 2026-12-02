// word-pairs.js — the homonym deck: one word, two unrelated lives.
// Each pair carries two definition clues, a fill-in example sentence per
// life, and a big typographic icon per card. Sixteen pairs ship; a run
// deals ten of them, so replays draw a fresh mix.
"use strict";

var WORD_PAIRS = [
  { word: "BANK", lives: [
    { icon: "≈", clue: "side of a river", example: "“We picnicked on the ___.”" },
    { icon: "$", clue: "keeps your money", example: "“She put her savings in the ___.”" } ] },
  { word: "BAT", lives: [
    { icon: "☾", clue: "flying night mammal", example: "“A ___ swooped out of the cave.”" },
    { icon: "⚾", clue: "baseball club", example: "“He swung the ___ and missed.”" } ] },
  { word: "CRANE", lives: [
    { icon: "♟", clue: "tall wading bird", example: "“A ___ stood in the marsh.”" },
    { icon: "⚙", clue: "lifts steel beams", example: "“The ___ hoisted the girder.”" } ] },
  { word: "SPRING", lives: [
    { icon: "❀", clue: "season after winter", example: "“Flowers bloom in ___.”" },
    { icon: "∿", clue: "coiled metal bouncer", example: "“The mattress ___ squeaked.”" } ] },
  { word: "MATCH", lives: [
    { icon: "♨", clue: "stick that makes fire", example: "“Strike a ___ to light it.”" },
    { icon: "♜", clue: "contest between rivals", example: "“The tennis ___ lasted hours.”" } ] },
  { word: "WAVE", lives: [
    { icon: "≋", clue: "swell of the ocean", example: "“A huge ___ crashed ashore.”" },
    { icon: "✋", clue: "hand greeting", example: "“Give grandma a ___ goodbye.”" } ] },
  { word: "PARK", lives: [
    { icon: "♣", clue: "green city playground", example: "“Kids played in the ___.”" },
    { icon: "P", clue: "leave your car here", example: "“___ the car by the curb.”" } ] },
  { word: "RING", lives: [
    { icon: "○", clue: "jewelry for a finger", example: "“The gold ___ fit perfectly.”" },
    { icon: "♪", clue: "sound of a bell", example: "“Hear the church bells ___.”" } ] },
  { word: "LETTER", lives: [
    { icon: "✉", clue: "mail in an envelope", example: "“She mailed the ___ today.”" },
    { icon: "A", clue: "A, B, or C", example: "“Pick a ___ of the alphabet.”" } ] },
  { word: "WATCH", lives: [
    { icon: "◷", clue: "timepiece on a wrist", example: "“His ___ says noon.”" },
    { icon: "◉", clue: "look at closely", example: "“___ the magician's hands.”" } ] },
  { word: "BARK", lives: [
    { icon: "♠", clue: "rough tree skin", example: "“The oak's ___ is cracked.”" },
    { icon: "!", clue: "a dog's loud shout", example: "“The puppy let out a ___.”" } ] },
  { word: "FAIR", lives: [
    { icon: "⚖", clue: "just and honest", example: "“That was a ___ decision.”" },
    { icon: "★", clue: "carnival with rides", example: "“We ate corn dogs at the ___.”" } ] },
  { word: "LIGHT", lives: [
    { icon: "☀", clue: "glow from a lamp", example: "“Turn on the ___ please.”" },
    { icon: "☁", clue: "not heavy at all", example: "“This suitcase feels ___.”" } ] },
  { word: "ROCK", lives: [
    { icon: "▲", clue: "hard lump of stone", example: "“He threw a ___ in the pond.”" },
    { icon: "♫", clue: "loud guitar music", example: "“The band plays ___.”" } ] },
  { word: "DATE", lives: [
    { icon: "▦", clue: "day on a calendar", example: "“Circle the ___ in red.”" },
    { icon: "♥", clue: "romantic night out", example: "“They went on a ___.”" } ] },
  { word: "SEAL", lives: [
    { icon: "≈", clue: "flippered sea mammal", example: "“A ___ barked on the rocks.”" },
    { icon: "✦", clue: "stamp that closes it", example: "“Press the wax ___ shut.”" } ] }
];

// Deal a shuffled run of `count` pairs (Fisher-Yates on a copy).
function dealPairs(count) {
  var deck = WORD_PAIRS.slice();
  for (var i = deck.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
  }
  return deck.slice(0, count);
}
