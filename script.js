/*-A user has three tries to guess the number, between 1-100, that the computer picked.
-Whenever they guess, let them know if their guess is too high, or too low.
-After their third guess, reveal the number the computer chose to them, and let them know if they got it right or wrong.
-Use an HTML form to create an input input field for the user to enter their guess
-Add a "Submit" button to the form, and use the "onsubmit" attribute to call your JavaScript function.
-When your form submits, it'll disappear (which you don't want) and the reason this is happening is because the "form" is trying to actually submit data to a backend somewhere, but there's no backend, you just want to use the form submission to trigger your JavaScript function. To solve this, Google "html prevent form submit" and that should point you in the right direction.
-Send me the project for review and get started on the next project.
-Add a "reset" button so someone can start the game over, and update your logic so that after a user's three tries, the next time they try, you prompt them to reset the game and start over. Note: do not reload the page, use JavaScript to reset your values.*/

let gameOver = false;
let tries = document.getElementById("attempts");
let randomNum = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let maxAttempts = 3;

function guessNum(event) {
    event.preventDefault();
    let message = document.getElementById("result").textContent;
    let inputGuess = document.getElementById("guess-input").value;
    let guess = Number(inputGuess);
    randomNum = Math.floor(Math.random() * 100) + 1;

    if (gameOver) {
        message = `❌ Game Over!!! Please reset to play again.`;
        return;
    }

    guess;
    message = "";
    attempts++;

    if (attempts >= maxAttempts) {
        message = `❌😪 Out of tries!! The number was ${randomNum}. Click reset button to start again!`;
        gameOver = true;
    } else if (guess === randomNum) {
        message = `🎉😊Congratulations!! You guessed the right number, ${randomNum} in ${attempts} attempts.`;
        gameOver = true;
    } else if (guess > randomNum) {
        message = `🫣😏Too High...!! Try again.`;
    } else {
        message = `😔😢OOPS! Too low..!! Try again.`;
    }

    tries.textContent = `Attempts so far: ${attempts}`;
    document.getElementById("result").textContent = message;
    inputGuess = "";
}

function resetGame() {
    randomNum = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    gameOver = false;
    tries.textContent = `No Attempts yet!`;
    document.getElementById("guess-input").value = "";
    document.getElementById("result").textContent = "";
}
