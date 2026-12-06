/*This function will generate a random number between 0 & 1. Then it is rounded
off. Then it is limited to the digit '2'. Thus the possible outputs are:
'0', '1', '2'. Then these three results are assigned to 'Rock', 'Paper', 
'Scissors' respectively.*/
function getComputerChoice() {
    let random_number = Math.floor(Math.random() * 3);
    let message;

    if (random_number === 0) {
        message = 'Rock';
    }
    else if (random_number === 1) {
        message = 'Paper';
    }
    else if (random_number === 2) {
        message = 'Scissors';
    }

    console.log(message);
}

console.log("Bot:")
getComputerChoice()