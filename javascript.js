/* This function will generate a random number between 0 & 1. Then it is rounded
off. Then it is limited to the digit '2'. Thus the possible outputs are:
'0', '1', '2'. Then these three results are assigned to 'Rock', 'Paper', 
'Scissors' respectively.------------------------------------------------------*/
function getComputerChoice() {
    let random_number = Math.floor(Math.random() * 3);
    let message;

    if (random_number === 0) {
        message = 'Rock'; // 0 = Rock
    }
    else if (random_number === 1) {
        message = 'Paper'; // 1 = Paper
    }
    else if (random_number === 2) {
        message = 'Scissors'; // 2 = Scissors
    }

    console.log(`Bot  : ${message}`);
}

/* This function will collect a user input and returns the value--------------*/
function getHumanChoice() {
    let human_choice = prompt("Rock...Paper...Scissors");
    console.log(`Human: ${human_choice}`);
}


// Initializing scores to zero--------------------------------------------------
let humanScore = 0;
let computerScore = 0;


