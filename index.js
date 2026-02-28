function getComputerChoice(){
    choice = Math.random()*3;
    if(choice <= 1){
        return "rock";
    } else if (choice <= 2){
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let humanChoice = prompt("What would you like to play? Rock? Paper? Scissors?")
    return humanChoice;
}


function playGame(){

    function playRound() {
        let humanChoice = getHumanChoice().toLowerCase();
        let computerChoice = getComputerChoice();
        console.log("You played " + humanChoice + " and the computer played " + computerChoice + ".")
        if (humanChoice == computerChoice){
            "You tied."
        } else if ((humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "paper" && computerChoice == "rock") || (humanChoice == "scissors" && computerChoice == "paper")){
            "You won!"
            humanScore++;
        } else {
            "You lost!"
            computerScore++;
        }
    }

    for(i=0;i<=4;i++){
        playRound();
        console.log("The computer score is "+computerScore+".");
        console.log("Your score is "+humanScore+".");
    }

}

let humanScore = 0;
let computerScore = 0;
playGame();