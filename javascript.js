/* This function will generate a random number between 0 & 1. Then it is rounded
off. Then it is limited to the digit '2'. Thus the possible outputs are:
'0', '1', '2'. Then these three results are assigned to 'Rock', 'Paper', 
'Scissors' respectively.------------------------------------------------------*/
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

/* This function will collect a Human input and returns the value-------------*/
function getHumanChoice() {
    let human_choice = prompt("Rock...Paper...Scissors");

    return human_choice;
}

// This function collects the Human & Computer choices, calculate the winner,
// update the score, display the winner and score.
function playRound(humanChoice, computerChoice) {
    console.log(`Human: ${humanChoice}`);
    console.log(`Bot: ${computerChoice}`);

    let winner_message;

    if (humanChoice === 'rock') {
        if (computerChoice === 'rock') {
            winner_message = 'Tie';
        }
        else if (computerChoice === 'paper') {
            winner_message = 'Bot wins';
            computerScore += 1;
        }
        else if (computerChoice === 'scissors') {
            winner_message = 'Human wins';
            humanScore += 1;
        }
    }

    if (humanChoice === 'paper') {
        if (computerChoice === 'rock') {
            winner_message = 'Human wins';
            humanScore += 1;
        }
        else if (computerChoice === 'paper') {
            winner_message = 'Tie';
        }
        else if (computerChoice === 'scissors') {
            winner_message = 'Bot wins';
            computerScore += 1;
        }
    }

    if (humanChoice === 'scissors') {
        if (computerChoice === 'rock') {
            winner_message = 'Bot wins';
            computerScore += 1;
        }
        else if (computerChoice === 'paper') {
            winner_message = 'Human wins';
            humanScore += 1;
        }
        else if (computerChoice === 'scissors') {
            winner_message = 'Tie';
        }
    }

    console.log(winner_message);

}



// This function calls the 'playRound' function 5 times, at the end displays the
// winner and total score.
function playGame() {
    
    let humanSelection;
    let computerSelection;


    // Calling 'playRound' function 5 times
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

}


//------------------------------------------------------------------------------
//---------------------- Game flow starts from here ----------------------------
//------------------------------------------------------------------------------


// Initializing scores to zero--------------------------------------------------
let humanScore = 0;
let computerScore = 0;


// Calling the playGame function------------------------------------------------
playGame();


// Displaying scores------------------------------------------------------------
console.log(`Human score: ${humanScore}`);
console.log(`Computer score: ${computerScore}`);

// Identifying and displaying the winner----------------------------------------
if (humanScore > computerScore) {
    console.log(`The winner is Human`);
}

else {
    console.log(`The winner is Computer`);
}

// End of the game--------------------------------------------------------------