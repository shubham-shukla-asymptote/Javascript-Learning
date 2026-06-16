let priviousGuess = document.querySelector('.guesses')
let remain = document.querySelector('.lastResult')
let remainChance = parseInt(remain.textContent)
console.log(remainChance)
let loworHi = document.querySelector('.lowOrHi')

let form = document.querySelector('form')

let submit = document.querySelector
    ('#subt')
let number = Math.floor(Math.random() * 100 + 1)
console.log(number)


form.addEventListener('submit', (e) => {
    e.preventDefault();
    remain.innerHTML = remainChance;
    let guessFeild = parseInt(document.querySelector('#guessField').value)

    if (guessFeild < 1 || isNaN(guessFeild) || guessFeild > 100) {
        loworHi.innerHTML = `enter a valid number `;
        return;
    }// validateGUess
    else if (guessFeild === number) {
        loworHi.innerHTML = ` Congratulations! Your Guess is Right`; // displayMessage
        return;

    }
    else if (guessFeild > number) {
        loworHi.innerHTML = `your guess is greater than original Number`

    }
    else {
        loworHi.innerHTML = `your number is less than original`;
    }// checkguess

    if (remainChance === 0) {
        loworHi.innerHTML = `The Game is over. number:${number} `
        endGame();
    }
    if (remainChance <= 0) return;
    remainChance -= 1;
    priviousGuess.innerHTML += `${guessFeild} `;
    form.reset();
})
function endGame(){
    
    submitBtn.disabled=true;
     document.querySelector('#guessField').disabled = true;
}
