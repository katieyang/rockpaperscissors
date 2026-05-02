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

function playRound(humanChoice) {
    if ((humanScore==0)&&(computerScore==0)){
        document.querySelector("#gameEnd").innerHTML = "First to five points wins the game.";
    }
    let computerChoice = getComputerChoice();
    document.querySelector("#text").innerHTML = "You played " + humanChoice + " and the computer played " + computerChoice + ".";
    if (humanChoice == computerChoice){
        document.querySelector("#results").innerHTML = "You tied."
        humanScore++;
        computerScore++;
    } else if ((humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "paper" && computerChoice == "rock") || (humanChoice == "scissors" && computerChoice == "paper")){
        document.querySelector("#results").innerHTML = "You won!"
        humanScore++;
    } else {
        document.querySelector("#results").innerHTML = "You lost!"
        computerScore++;
    }
    // display score
    document.querySelector("#compScore").innerHTML = computerScore;
    document.querySelector("#humanScore").innerHTML = humanScore;
    // when one player reaches five points
    if ((humanScore == 5) && (computerScore == 5)){
        document.querySelector("#gameEnd").innerHTML = "You tied! Click a button to play again.";
        humanScore = 0
        computerScore = 0
    }    
    else if (humanScore == 5){
        document.querySelector("#gameEnd").innerHTML = "You won! Click a button to play again.";
        humanScore = 0
        computerScore = 0
    }
    else if (computerScore == 5){
        document.querySelector("#gameEnd").innerHTML = "You lost! Click a button to play again.";
        humanScore = 0
        computerScore = 0
    }
}

document.querySelector("#rock").addEventListener("click", () => {
    playRound("rock");
})

document.querySelector("#paper").addEventListener("click", () => {
    playRound("paper");
})

document.querySelector("#scissors").addEventListener("click", () => {
    playRound("scissors");
})


let humanScore = 0;
let computerScore = 0;