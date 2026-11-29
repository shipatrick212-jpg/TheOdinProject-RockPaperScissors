const rock = "rock"

const paper = "paper"

const scissors = "scissors"

function getComputerChoice() {
    const random = Math.floor(Math.random() * 3 + 1);
    if (random === 1) {
        return(rock)
    }
    else if (random === 2) {
        return(paper) 
    }
    else {
        return(scissors)
    }
}

function getHumanChoice() {
        const humanChoice = prompt("'rock', 'paper', 'scissors' shoot (best of 5): ").toLowerCase();
        return humanChoice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice,computerChoice) {
    if (humanChoice === "rock" && computerChoice === paper) {
        alert("Computer choice: " + paper);
        alert("Paper beats rock, computer wins");
        computerScore += 1;
    }
    else if (humanChoice === "rock" && computerChoice === rock) {
        alert("Computer choice: " + rock);
        alert("Draw");
    }
    else if (humanChoice === "rock" && computerChoice === scissors ) {
        alert("Computer choice: " + scissors);
        alert("Rock beats scissors, you win");
        humanScore += 1;
    }
    else if (humanChoice === "paper" && computerChoice === paper) {
        alert("Computer choice: " + paper);
        alert("Draw")
    }
    else if (humanChoice === "paper" && computerChoice === rock) {
        alert("Computer choice: " + rock);
        alert("Paper beats rock, you win");
        humanScore += 1;
    }
    else if (humanChoice === "paper" && computerChoice === scissors) {
        alert("Computer choice: " + scissors);
        alert("Scissors beats paper, computer wins");
        computerScore += 1;
    }
    else if (humanChoice === "scissors" && computerChoice === paper) {
        alert("Computer choice: " + paper);
        alert("Scissors beats paper, you win");
        humanScore += 1;
    }
    else if (humanChoice === "scissors" && computerChoice === rock) {
        alert("Computer choice: " + rock);
        alert("Rock beats scissors, computer wins");
        computerScore += 1;
    }
    else if (humanChoice === "scissors" && computerChoice === scissors) {
        alert("Computer choice: " + scissors);
        alert("Draw");
    } 
}

function playGame() {

    while (humanScore < 3 && computerScore < 3) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice,computerChoice);
        alert("Your score - computer score: " + String(humanScore) + " - " + String(computerScore));
    }
    if (humanScore === 3) {
    alert( "You won: " + String(humanScore) + " - " + String(computerScore))
    }
    else if (computerScore === 3) {
    alert("Computer won: " + String(computerScore) + " - " + String(humanScore))
    }
}

playGame();

