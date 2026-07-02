let targetNumber;
let attempts;
let history;
let gameActive;

const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const messageEl = document.getElementById('message');
const attemptsEl = document.getElementById('attempts');
const historyEl = document.getElementById('history');
const restartBtn = document.getElementById('restart-btn');

function initGame() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    history = [];
    gameActive = true;
    
    guessInput.value = '';
    messageEl.textContent = '';
    messageEl.className = '';
    attemptsEl.textContent = 'Attempts: 0';
    historyEl.textContent = 'None';
    
    restartBtn.classList.add('hidden');
    guessInput.disabled = false;
    guessBtn.disabled = false;
    guessInput.focus();
}

function createConfetti() {
    const colors = ['#00d2ff', '#3a7bd5', '#ff4b2b', '#00b09b', '#fbc531'];
    for(let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 1 + 's';
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

function handleGuess() {
    if (!gameActive) return;
    
    const guess = parseInt(guessInput.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        messageEl.textContent = 'Please enter a valid number between 1 and 100.';
        messageEl.className = 'error';
        return;
    }
    
    attempts++;
    history.push(guess);
    attemptsEl.textContent = `Attempts: ${attempts}`;
    historyEl.textContent = history.join(', ');
    
    if (guess === targetNumber) {
        messageEl.textContent = `🎉 Correct! You guessed it in ${attempts} attempts!`;
        messageEl.className = 'success';
        gameActive = false;
        guessInput.disabled = true;
        guessBtn.disabled = true;
        restartBtn.classList.remove('hidden');
        createConfetti();
    } else if (guess < targetNumber) {
        messageEl.textContent = 'Too low! Try a higher number.';
        messageEl.className = 'warning';
        guessInput.value = '';
        guessInput.focus();
    } else {
        messageEl.textContent = 'Too high! Try a lower number.';
        messageEl.className = 'warning';
        guessInput.value = '';
        guessInput.focus();
    }
}

guessBtn.addEventListener('click', handleGuess);

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleGuess();
    }
});

restartBtn.addEventListener('click', initGame);

// Initialize game on load
initGame();
