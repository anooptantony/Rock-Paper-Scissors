// This function will randomly choose a value for computer.
function getComputerChoice() {
    let random_number = Math.floor(Math.random() * 3);
    let computer_choice;

    if (random_number === 0) {
        computer_choice = 'rock'; // 0 = Rock
    }
    else if (random_number === 1) {
        computer_choice = 'paper'; // 1 = Paper
    }
    else if (random_number === 2) {
        computer_choice = 'scissors'; // 2 = Scissors
    }

    return computer_choice;
}


// This function collects the Human & Computer choices, calculate the winner,
// update the score, display the winner and score.
function playRound(humanChoice, computerChoice) {
    let winner;

    if (humanChoice === 'rock') {
        if (computerChoice === 'rock') {
            winner = 'Tie';
        }
        else if (computerChoice === 'paper') {
            winner = 'Computer';
            computerScore += 1;
        }
        else if (computerChoice === 'scissors') {
            winner = 'Human';
            humanScore += 1;
        }
    }

    if (humanChoice === 'paper') {
        if (computerChoice === 'rock') {
            winner = 'Human';
            humanScore += 1;
        }
        else if (computerChoice === 'paper') {
            winner = 'Tie';
        }
        else if (computerChoice === 'scissors') {
            winner = 'Computer';
            computerScore += 1;
        }
    }

    if (humanChoice === 'scissors') {
        if (computerChoice === 'rock') {
            winner = 'Computer';
            computerScore += 1;
        }
        else if (computerChoice === 'paper') {
            winner = 'Human';
            humanScore += 1;
        }
        else if (computerChoice === 'scissors') {
            winner = 'Tie';
        }
    }

    return winner;

}


// Checks for a winner
function check_winner() {
    if (humanScore === 5) {
        let final_winner = document.createElement("div");
        final_winner.textContent = `Final winner: Human`;
        document.body.appendChild(final_winner);
        reset_game();
    }

    if (computerScore === 5) {
        let final_winner = document.createElement("div");
        final_winner.textContent = `Final winner: Computer`;
        document.body.appendChild(final_winner);
        reset_game();
    }
}


// Reset the scores to zero
function reset_game() {
    humanScore = 0;
    computerScore = 0;
}


// Function to play when human chooses Rock button.
function play_rock_button() {
    humanSelection = "rock";
    computerSelection = getComputerChoice();

    // Displaying Human choice
    let choice_human = document.getElementById("choice_human");
    let human_choice_div = document.getElementById("human_choice_div");

    if (human_choice_div === "") {
        human_choice_div.textContent = humanSelection;
    } else {
        human_choice_div.textContent = humanSelection;
    }


    // Displaying Computer choice
    let choice_computer = document.getElementById("choice_computer");
    let computer_choice_div = document.getElementById("computer_choice_div");

    if (computer_choice_div === "") {
        computer_choice_div.textContent = computerSelection;
    } else {
        computer_choice_div.textContent = computerSelection;
    }


    // Displaying winner
    let winner_message = playRound(humanSelection, computerSelection);
    let winner_div = document.createElement("div");
    winner_div.textContent = `Winner: ${winner_message}`;
    document.body.appendChild(winner_div);

    // Displaying scores
    let score_div = document.createElement("div");
    score_div.textContent = `Human score: ${humanScore} | Computer score: ${computerScore}`;
    document.body.appendChild(score_div);

    // Displaying a line
    let underline_div = document.createElement("div");
    underline_div.textContent = `---------------------------------------------`;
    document.body.appendChild(underline_div);

    // Checking for a winner
    check_winner();
}


// Function to play when human chooses Paper button.
function play_paper_button() {
    humanSelection = "paper";
    computerSelection = getComputerChoice();

    // Displaying Human choice
    let choice_human = document.getElementById("choice_human");
    let human_choice_div = document.getElementById("human_choice_div");

    if (human_choice_div === "") {
        human_choice_div.textContent = humanSelection;
    } else {
        human_choice_div.textContent = humanSelection;
    }


    // Displaying Computer choice
    let choice_computer = document.getElementById("choice_computer");
    let computer_choice_div = document.getElementById("computer_choice_div");

    if (computer_choice_div === "") {
        computer_choice_div.textContent = computerSelection;
    } else {
        computer_choice_div.textContent = computerSelection;
    }


    // Displaying winner
    let winner_message = playRound(humanSelection, computerSelection);
    let winner_div = document.createElement("div");
    winner_div.textContent = `Winner: ${winner_message}`;
    document.body.appendChild(winner_div);

    // Displaying scores
    let score_div = document.createElement("div");
    score_div.textContent = `Human score: ${humanScore} | Computer score: ${computerScore}`;
    document.body.appendChild(score_div);

    // Displaying a line
    let underline_div = document.createElement("div");
    underline_div.textContent = `---------------------------------------------`;
    document.body.appendChild(underline_div);

    // Checking for a winner
    check_winner();
}


function play_scissors_button() {
    humanSelection = "scissors";
    computerSelection = getComputerChoice();

    // Displaying Human choice
    let choice_human = document.getElementById("choice_human");
    let human_choice_div = document.getElementById("human_choice_div");

    if (human_choice_div === "") {
        human_choice_div.textContent = humanSelection;
    } else {
        human_choice_div.textContent = humanSelection;
    }


    // Displaying Computer choice
    let choice_computer = document.getElementById("choice_computer");
    let computer_choice_div = document.getElementById("computer_choice_div");

    if (computer_choice_div === "") {
        computer_choice_div.textContent = computerSelection;
    } else {
        computer_choice_div.textContent = computerSelection;
    }


    // Displaying winner
    let winner_message = playRound(humanSelection, computerSelection);
    let winner_div = document.createElement("div");
    winner_div.textContent = `Winner: ${winner_message}`;
    document.body.appendChild(winner_div);

    // Displaying scores
    let score_div = document.createElement("div");
    score_div.textContent = `Human score: ${humanScore} | Computer score: ${computerScore}`;
    document.body.appendChild(score_div);

    // Displaying a line
    let underline_div = document.createElement("div");
    underline_div.textContent = `---------------------------------------------`;
    document.body.appendChild(underline_div);

    // Checking for a winner
    check_winner();
}


/* -----------------------------------------------------------------------------
------------------------ Game flow starts here ---------------------------------
----------------------------------------------------------------------------- */


// Initializing scores to zero
let humanScore = 0;
let computerScore = 0;


// Initializing selections to null
let humanSelection = "";
let computerSelection = "";


// Event listener for 'Rock' button
let rock_button = document.getElementById("rock_button");
rock_button.addEventListener("click", play_rock_button);


// Event listener for 'Paper' button
let paper_button = document.getElementById("paper_button");
paper_button.addEventListener("click", play_paper_button);


// Event listener for 'Scissors' button
let scissors_button = document.getElementById("scissors_button");
scissors_button.addEventListener("click", play_scissors_button);


// End of the game--------------------------------------------------------------