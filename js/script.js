let randomNumber = 0;
let attemptsLeft = 7;
let guessesList = [];
let totalWins = 0;
let totalLosses = 0;

window.addEventListener('DOMContentLoaded', function() {
    startNewGame();
    
    document.querySelector('#guessForm').addEventListener('submit', handleGuess);
    document.querySelector('#resetBtn').addEventListener('click', startNewGame);
});

function startNewGame() {
    randomNumber = Math.floor(Math.random() * 99) + 1;
    attemptsLeft = 7;
    guessesList = [];
    
    document.querySelector('#attemptsRemaining').textContent = '7';
    document.querySelector('#guessesList').textContent = '';
    document.querySelector('#feedback').textContent = '';
    document.querySelector('#feedback').className = 'feedback';
    document.querySelector('#playerGuess').value = '';
    document.querySelector('#playerGuess').focus();
    
    document.querySelector('#guessBtn').style.display = 'inline-block';
    document.querySelector('#resetBtn').style.display = 'none';
    document.querySelector('#guessForm').style.display = 'block';
}

function handleGuess(event) {
    event.preventDefault();
    
    const input = document.querySelector('#playerGuess');
    const guess = parseInt(input.value);
    const feedbackDiv = document.querySelector('#feedback');
    
    if (isNaN(guess) || guess < 1 || guess > 99) {
        feedbackDiv.textContent = 'Error: Please enter a number between 1 and 99.';
        feedbackDiv.className = 'feedback error';
        input.value = '';
        input.focus();
        return;
    }
    
    if (guessesList.includes(guess)) {
        feedbackDiv.textContent = 'You already guessed ' + guess + '. Try a different number.';
        feedbackDiv.className = 'feedback warning';
        input.value = '';
        input.focus();
        return;
    }
    
    guessesList.push(guess);
    attemptsLeft--;
    
    document.querySelector('#attemptsRemaining').textContent = attemptsLeft;
    
    document.querySelector('#guessesList').textContent = guessesList.join(', ');
    
    if (guess === randomNumber) {
        feedbackDiv.textContent = 'Congratulations! You guessed the number ' + randomNumber + ' in ' + (7 - attemptsLeft) + ' attempts!';
        feedbackDiv.className = 'feedback success';
        totalWins++;
        endGame();
    }
    else if (attemptsLeft === 0) {
        feedbackDiv.textContent = 'You Lost! The number was ' + randomNumber + '.';
        feedbackDiv.className = 'feedback lose';
        totalLosses++;
        endGame();
    }
    else if (guess < randomNumber) {
        feedbackDiv.textContent = 'Too low! Try again.';
        feedbackDiv.className = 'feedback hint';
    }
    else {
        feedbackDiv.textContent = 'Too high! Try again.';
        feedbackDiv.className = 'feedback hint';
    }
    
    document.querySelector('#gamesWon').textContent = totalWins;
    document.querySelector('#gamesLost').textContent = totalLosses;
    
    input.value = '';
    input.focus();
}

function endGame() {
    document.querySelector('#guessBtn').style.display = 'none';
    document.querySelector('#resetBtn').style.display = 'inline-block';
    document.querySelector('#playerGuess').disabled = true;
}
