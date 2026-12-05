//This function will generate a random number between 0 & 1. Then it is rounded
//off. Then it is limited to the digit '3'.
function getComputerChoice() {
    let random_number = Math.floor(Math.random() * 3);
    console.log(random_number);
}

getComputerChoice()