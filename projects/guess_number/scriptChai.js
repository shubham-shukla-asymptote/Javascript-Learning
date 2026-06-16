let randomNumber = parseInt((Math.random() * 100) + 1)
let submit = document.querySelector('#subt')
let guessFeild = document.querySelector('#guessField')
let guessSlot = document.querySelector('.guesses')
let remain = document.querySelector('.lastResult')
let loworHi = document.querySelector('.lowOrHi')
let form = document.querySelector('form')
let startOver = document.querySelector('.resultParas')
const p=document.createElement('p')

let previousGuess = [];
let remainChance = 10;
let numberGuess = 1;
let playGame = true;


if (playGame) {
    submit.addEventListener('click', (e) => {
        e.preventDefault();
        let guess = parseInt(guessFeild.value)
        guessValidation(guess);

    })
}
function guessValidation(guess) {
    if (guess < 1 || isNaN(guess) || guess > 100) {
        alert('Please enter a valid Number')

    } else {
        previousGuess.push(guess);
        if (numberGuess === 11) {
            displayGuess(guess)
            displayMessage(`Game Over! Random Number was ${randomNumber}`)
            endGame();
        }
        else {
            displayGuess(guess);
            checkGuess(guess);
        }

    }
}
function checkGuess(guess) {

    if (guess === randomNumber) {
        displayMessage(` Congratulations! Your Guess is Right`) 
        endGame();

    }
    else if (guess > randomNumber) {
        displayMessage(`your guess is greater than original Number`)

    }
    else {
        displayMessage(`your number is less than original`);
    }

}
function displayGuess(guess) {
    guessFeild.value = '';
    guessSlot.innerHTML += `${guess} `
    numberGuess++;
    remain.innerHTML = `${11 - numberGuess}`
}
function displayMessage(message) {
    loworHi.innerHTML = `<h2>${message}</h2>`

}
function endGame() {
    guessFeild.value='';
    guessFeild.setAttribute('disabled','')
    p.classList.add('button')
    p.innerHTML='<h2 id="newGame">Start new Game</h2>'
    startOver.appendChild(p);
    playGame=false;
    newGame();

}
function newGame() {
    let h2=document.querySelector('#newGame')
    h2.addEventListener('click',(e)=>{
    randomNumber = parseInt((Math.random() * 100) + 1)  
     previousGuess=[];
     numberGuess=1;
     loworHi.innerHTML='';
     guessSlot.innerHTML=''; 
     remain.innerHTML=`${11-numberGuess}`
     guessFeild.removeAttribute('disabled')
     startOver.removeChild(p);
        
    playGame=true;
    })

}