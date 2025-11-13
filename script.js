const words = ['javascript', 'python', 'computer', 'algorithm', 'function', 'variable', 'array', 'object', 'string', 'boolean'];

let currentWord = '';
let scrambledWord = '';
let score = 0;
let hintsUsed = 0;

const scrambledWordElement = document.getElementById('scrambled-word');
const guessInput = document.getElementById('guess-input');
const submitBtn = document.getElementById('submit-btn');
const hintBtn = document.getElementById('hint-btn');
const messageElement = document.getElementById('message');
const scoreValue = document.getElementById('score-value');
const hintsValue = document.getElementById('hints-value');
const newGameBtn = document.getElementById('new-game-btn');

function scrambleWord(word) {
    const letters = word.split('');
    for (let i = letters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    return letters.join('');
}

function loadNewWord() {
    currentWord = words[Math.floor(Math.random() * words.length)];
    scrambledWord = scrambleWord(currentWord);
    scrambledWordElement.textContent = scrambledWord;
    guessInput.value = '';
    messageElement.textContent = '';
}

function checkGuess() {
    const guess = guessInput.value.toLowerCase().trim();
    if (guess === currentWord) {
        messageElement.textContent = 'Correct! Well done!';
        messageElement.style.color = 'green';
        score++;
        scoreValue.textContent = score;
        setTimeout(loadNewWord, 2000);
    } else {
        messageElement.textContent = 'Incorrect. Try again!';
        messageElement.style.color = 'red';
    }
}

function showHint() {
    messageElement.textContent = `Hint: The word is '${currentWord}'`;
    messageElement.style.color = 'blue';
    hintsUsed++;
    hintsValue.textContent = hintsUsed;
}

function newGame() {
    score = 0;
    hintsUsed = 0;
    scoreValue.textContent = score;
    hintsValue.textContent = hintsUsed;
    loadNewWord();
}

submitBtn.addEventListener('click', checkGuess);
hintBtn.addEventListener('click', showHint);
newGameBtn.addEventListener('click', newGame);

guessInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        checkGuess();
    }
});

// Initialize the game
newGame();
