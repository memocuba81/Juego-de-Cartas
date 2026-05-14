const suits = ["S","H","D","C"];
const values = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

let deck = [];
let currentCard;
let nextCard;

let score = 0;
let coins = 100;

const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const coinsEl = document.getElementById("coins");

const currentEl = document.getElementById("currentCard");
const nextEl = document.getElementById("nextCard");
const messageEl = document.getElementById("message");

const highBtn = document.getElementById("highBtn");
const lowBtn = document.getElementById("lowBtn");
const resetBtn = document.getElementById("resetBtn");

let bestScore = localStorage.getItem("bestScore") || 0;
bestEl.textContent = bestScore;

/* 🔊 sonidos */
const flipSound = new Audio("https://cdn.freesound.org/previews/522/522253_10829266-lq.mp3");
const winSound  = new Audio("https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3");
const loseSound = new Audio("https://cdn.freesound.org/previews/171/171671_2437358-lq.mp3");
/* 🃏 carta */
function cardImage(card) {
  return `cards/${card.value}${card.suit}.png`;
}

/* 🎴 deck */
function createDeck() {
  deck = [];
  for (let s of suits) {
    for (let v of values) {
      deck.push({ suit: s, value: v });
    }
  }
}

function shuffle() {
  deck.sort(() => Math.random() - 0.5);
}

function draw() {
  return deck.pop();
}

function value(card) {
  return values.indexOf(card.value);
}

/* 🚀 start */
function startGame() {
  createDeck();
  shuffle();

  currentCard = draw();
  currentEl.src = cardImage(currentCard);

  nextEl.src = "cards/BACK.png";

  score = 0;
  scoreEl.textContent = score;

  messageEl.textContent = "";
}

/* 🎮 play */
function guess(type) {

  if (coins <= 0) {
    messageEl.textContent = "Sin monedas 😢";
    return;
  }

  coins -= 5;
  coinsEl.textContent = coins;

flipSound.currentTime = 0;
flipSound.play();

winSound.currentTime = 0;
winSound.play();

loseSound.currentTime = 0;
loseSound.play();

  nextCard = draw();
  nextEl.classList.add("flip");

  setTimeout(() => {
    nextEl.src = cardImage(nextCard);
    nextEl.classList.remove("hidden");
  }, 250);

  const current = value(currentCard);
  const next = value(nextCard);

  let correct = false;

  if (type === "higher" && next >= current) correct = true;
  if (type === "lower" && next <= current) correct = true;

  setTimeout(() => {

    nextEl.classList.remove("flip");

    if (correct) {
      score++;
      coins += 10;
      messageEl.textContent = "✔ WIN";
      winSound.play();
    } else {
      messageEl.textContent = "❌ LOSE";
      loseSound.play();

      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem("bestScore", bestScore);
        bestEl.textContent = bestScore;
      }

      score = 0;
    }

    currentCard = nextCard;
    currentEl.src = cardImage(currentCard);
    nextEl.src = "cards/BACK.png";

    scoreEl.textContent = score;
    coinsEl.textContent = coins;

  }, 700);
}

/* buttons */
highBtn.onclick = () => guess("higher");
lowBtn.onclick = () => guess("lower");
resetBtn.onclick = () => startGame();

startGame();