/*-A user has three tries to guess the number, between 1-100, that the computer picked.
-Whenever they guess, let them know if their guess is too high, or too low.
-After their third guess, reveal the number the computer chose to them, and let them know if they got it right or wrong.
-Use an HTML form to create an input input field for the user to enter their guess
-Add a "Submit" button to the form, and use the "onsubmit" attribute to call your JavaScript function.
-When your form submits, it'll disappear (which you don't want) and the reason this is happening is because the "form" is trying to actually submit data to a backend somewhere, but there's no backend, you just want to use the form submission to trigger your JavaScript function. To solve this, Google "html prevent form submit" and that should point you in the right direction.
-Send me the project for review and get started on the next project.
-Add a "reset" button so someone can start the game over, and update your logic so that after a user's three tries, the next time they try, you prompt them to reset the game and start over. Note: do not reload the page, use JavaScript to reset your values.*/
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
    guess;

    if (attempts >= maxAttempts) {
        message = `❌Game Over! You have used up all your attempts. the number is ${randomNum}. Click reset Button and Start again !`;
        return;
    }

    attempts++;

    if (guess === randomNum) {
        message = `🎉😊Congratulations!! You guessed the right number, ${randomNum} in ${attempts} attempts.`;
    } else if (guess > randomNum) {
        message = `🫣😏Too High! The number is ${randomNum} and remaining attempts -> ${maxAttempts - attempts
            }. Try again.`;
    } else {
        message = `😔😢OOPS! Too low! Number is ${randomNum} and remaining attempts -> ${maxAttempts - attempts
            } only. Try again!!`;
    }

    if (attempts === maxAttempts && guess !== randomNum) {
        message = `❌Game Over! The number was ${randomNum}.`;
    }

    tries.textContent = `Attempts so far: ${attempts}`;
    document.getElementById("result").textContent = message;
}

function resetGame() {
    randomNum = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    inputGuess = "";
    message = `Game restarted! Guess again!!`;
}
