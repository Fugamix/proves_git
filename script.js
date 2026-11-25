const EMOJIS = ['🐶', '🐱', '🦊', '🐼', '🐸', '🦁', '🐵', '🐧'];

const board = document.getElementById('board');
const movesEl = document.getElementById('moves');
const timeEl = document.getElementById('time');
const bestEl = document.getElementById('best');
const messageEl = document.getElementById('message');

let first = null;
let lock = false;
let moves = 0;
let matches = 0;
let seconds = 0;
let timer = null;

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showBest() {
  const best = localStorage.getItem('memory-best');
  bestEl.textContent = best ? best + ' mov.' : '-';
}

function startGame() {
  clearInterval(timer);
  first = null;
  lock = false;
  moves = 0;
  matches = 0;
  seconds = 0;
  movesEl.textContent = 0;
  timeEl.textContent = 0;
  messageEl.textContent = '';
  board.innerHTML = '';
  showBest();

  shuffle([...EMOJIS, ...EMOJIS]).forEach(emoji => {
    const card = document.createElement('button');
    card.className = 'card';
    card.dataset.emoji = emoji;
    card.textContent = emoji;
    card.addEventListener('click', () => flip(card));
    board.appendChild(card);
  });
}

function flip(card) {
  if (lock || card === first || card.classList.contains('matched')) return;

  if (!timer) {
    timer = setInterval(() => {
      seconds++;
      timeEl.textContent = seconds;
    }, 1000);
  }

  card.classList.add('flipped');

  if (!first) {
    first = card;
    return;
  }

  moves++;
  movesEl.textContent = moves;

  if (first.dataset.emoji === card.dataset.emoji) {
    first.classList.replace('flipped', 'matched');
    card.classList.replace('flipped', 'matched');
    first = null;
    matches++;
    if (matches === EMOJIS.length) win();
  } else {
    lock = true;
    setTimeout(() => {
      first.classList.remove('flipped');
      card.classList.remove('flipped');
      first = null;
      lock = false;
    }, 800);
  }
}

function win() {
  clearInterval(timer);
  timer = null;
  const best = Number(localStorage.getItem('memory-best'));
  let text = `Has guanyat en ${moves} moviments i ${seconds}s! 🎉`;
  if (!best || moves < best) {
    localStorage.setItem('memory-best', moves);
    text += ' Nou rècord!';
    showBest();
  }
  messageEl.textContent = text;
}

document.getElementById('restart').addEventListener('click', startGame);
startGame();
