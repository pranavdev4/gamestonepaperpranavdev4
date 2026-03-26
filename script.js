// Initialize user and computer scores to 0
let userscore = 0;
let compscore = 0;

// Access all choice elements (rock, paper, scissors buttons/images)
const choices = document.querySelectorAll(".choice");

// Access message display paragraph
const msg = document.querySelector("#message");

// Access score display elements
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Function to generate computer's random choice
const genCompChoice = () => {
    const option = ["rock", "paper", "scissors"]; // available choices
    const randIdx = Math.floor(Math.random() * 3); // generate random index (0–2)
    return option[randIdx]; // return random choice
}

// Function to handle draw condition
const drawGame = (compChoice, userChoice) => {
    const draw = msg.innerText = `Draw! ${userChoice} & ${compChoice}`;
    console.log(draw); // log draw message in console
    msg.style.backgroundColor = "#081b31"; // reset background color
}

// Function to display winner and update scores
const showWinner = (showWinner, userChoice, compChoice) => {
    if (showWinner === true) {
        // If user wins
        userscore++; // increment user score
        userScorePara.innerText = userscore; // update UI
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "#1c6400"; // success color
    }
    else if (showWinner === false) {
        // If computer wins
        compscore++; // increment computer score
        compScorePara.innerText = compscore; // update UI
        msg.innerText = `Computer Win! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "#bc0202"; // failure color
    }
}

// Main game logic function
const playGame = (userChoice) => {
    // Log user's choice
    console.log("user choice =", userChoice);

    // Generate computer's choice
    const compChoice = genCompChoice();
    console.log("comp choice =", compChoice);

    // Check for draw condition
    if (userChoice === compChoice) {
        drawGame(userChoice, compChoice);
    } 
    else {
        let userWin = true; // assume user wins initially

        // Game rules logic
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        }
        else if (userChoice === "scissors") {
            userWin = compChoice === "rock" ? false : true;
        }

        // Display result
        showWinner(userWin, userChoice, compChoice);
    }
};

// Add click event listeners to each choice
choices.forEach((choice) => {
    console.log(choice); // log each choice element

    choice.addEventListener("click", () => {
        // Get user choice using element id
        const userChoice = choice.getAttribute("id");

        // Start the game with selected choice
        playGame(userChoice);
    });
});