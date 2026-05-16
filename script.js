const wordDisplay = document.querySelector(".word-display");
const guessesText = document.querySelector(".guesses-text");
const keyboardDiv = document.querySelector(".keyboard");
const hangmanImage = document.querySelector(".hangman-box img");
const gameModal = document.querySelector(".game-modal");
const playAgainBtn = document.querySelector(".play-again");
const closeBtn = document.querySelector(".close-btn");

const resultIcon = document.querySelector(".result-icon");
const resultTitle = document.querySelector(".result-title");
const resultText = document.querySelector(".result-text");

// SVG Icons
const winIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="#00e6ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 4H6v7a6 6 0 0 0 12 0V4Z"></path></svg>`;
const loseIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="#ff4757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="1"></circle><circle cx="15" cy="12" r="1"></circle><path d="M8 20v2h8v-2"></path><path d="M12 2v2"></path><path d="M12 4a8 8 0 0 0-8 8v8h16v-8a8 8 0 0 0-8-8Z"></path></svg>`;

const gameOver = (isWin) => {
    setTimeout(() => {
        // Set Icon
        resultIcon.innerHTML = isWin ? winIcon : loseIcon;
        
        // Set Title and Color
        resultTitle.innerText = isWin ? "VICTORY!" : "GAME OVER";
        resultTitle.className = `result-title ${isWin ? 'win-theme' : 'lose-theme'}`;
        
        // Set Secret Word
        resultText.innerHTML = `${isWin ? 'You guessed the word:' : 'The secret word was:'} <b>${currentWord}</b>`;
        
        // Show Modal
        gameModal.classList.add("show");
    }, 400);
}

// Ensure the Close (X) button works
closeBtn.addEventListener("click", () => {
    gameModal.classList.remove("show");
});

let currentWord, correctLetters, wrongGuessCount;
const maxGuesses = 6;

const resetGame = () => {
    correctLetters = [];
    wrongGuessCount = 0;
    // Change this line in resetGame() and handleClick()
    hangmanImage.src = `images/f${wrongGuessCount}.svg`;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
    keyboardDiv.querySelectorAll("button").forEach(btn => btn.disabled = false);
    wordDisplay.innerHTML = currentWord.split("").map(() => `<li class="letter"></li>`).join("");
    gameModal.classList.remove("show");
}

const getRandomWord = () => {
    const { word, hint } = wordList[Math.floor(Math.random() * wordList.length)];
    currentWord = word;
    document.querySelector(".hint-text").innerText = hint;
    resetGame();
}



const initGame = (button, clickedLetter) => {
    if(currentWord.includes(clickedLetter)) {
        [...currentWord].forEach((letter, index) => {
            if(letter === clickedLetter) {
                correctLetters.push(letter);
                wordDisplay.children[index].innerText = letter;
                wordDisplay.children[index].classList.add("guessed");
            }
        });
    } else {
        wrongGuessCount++;
        hangmanImage.src = `images/f${wrongGuessCount}.svg`;
    }
    button.disabled = true;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;

    if(wrongGuessCount === maxGuesses) return gameOver(false);
    if(correctLetters.length === currentWord.length) return gameOver(true);
}

// Create Keyboard
for (let i = 97; i <= 122; i++) {
    const button = document.createElement("button");
    const letter = String.fromCharCode(i);
    button.innerText = letter;
    keyboardDiv.appendChild(button);
    button.addEventListener("click", e => initGame(e.target, letter));
}

// Physical Keyboard Support
document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    if (key >= 'a' && key <= 'z') {
        const buttons = keyboardDiv.querySelectorAll("button");
        buttons.forEach(btn => {
            if (btn.innerText.toLowerCase() === key && !btn.disabled) {
                initGame(btn, key);
            }
        });
    }
});

// Modal Close & Reset
closeBtn.addEventListener("click", () => gameModal.classList.remove("show"));
playAgainBtn.addEventListener("click", getRandomWord);

getRandomWord();