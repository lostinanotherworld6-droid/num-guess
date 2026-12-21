const guessForm = document.getElementById('guessForm');
const guessInput = document.getElementById('guessInput');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');
const bestScoreDisplay = document.getElementById('bestScore');
const numberDisplay = document.getElementById('numberDisplay');
const resetButton = document.getElementById('resetButton');

let secretNumber;
let attempts;
let gameOver;
let bestScore = Number(localStorage.getItem('guessGameBest')) || null;

function startGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  gameOver = false;
  attemptsDisplay.textContent = attempts;
  numberDisplay.textContent = '?';
  message.textContent = 'Make your first guess!';
  message.className = 'message';
  guessInput.value = '';
  guessInput.disabled = false;
  guessForm.querySelector('button').disabled = false;
  guessInput.focus();
  bestScoreDisplay.textContent = bestScore ?? '—';
}

guessForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (gameOver) return;
  const guess = Number(guessInput.value);
  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    message.textContent = 'Enter a whole number from 1 to 100.';
    message.className = 'message error';
    return;
  }
  attempts += 1;
  attemptsDisplay.textContent = attempts;
  if (guess === secretNumber) {
    gameOver = true;
    numberDisplay.textContent = secretNumber;
    message.textContent = `You got it in ${attempts} ${attempts === 1 ? 'guess' : 'guesses'}! 🎉`;
    message.className = 'message success';
    if (bestScore === null || attempts < bestScore) {
      bestScore = attempts;
      localStorage.setItem('guessGameBest', String(bestScore));
      bestScoreDisplay.textContent = bestScore;
    }
    guessInput.disabled = true;
    guessForm.querySelector('button').disabled = true;
  } else {
    message.textContent = guess < secretNumber ? 'Too low — try a higher number.' : 'Too high — try a lower number.';
    message.className = 'message';
    guessInput.select();
  }
});
resetButton.addEventListener('click', startGame);
startGame();