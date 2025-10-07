let userScore = 0;
let computerScore = 0;
let rounds = 0;

function play(userChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  
  let resultText = `You chose ${userChoice}, Computer chose ${computerChoice}.<br>`;
  
  if (userChoice === computerChoice) {
    resultText += "😐 It's a tie!";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    userScore++;
    resultText += "🔥 You win this round!";
  } else {
    computerScore++;
    resultText += "💀 Computer wins this round!";
  }

  rounds++;

  document.getElementById("result").innerHTML = resultText;
  document.getElementById("scoreboard").innerHTML =
    `You: ${userScore} | Computer: ${computerScore}`;

  if (rounds === 5) {
    setTimeout(() => {
      if (userScore > computerScore) alert("🏆 You won the match!");
      else if (userScore < computerScore) alert("🤖 Computer wins!");
      else alert("🤝 It's a draw!");
      resetGame();
    }, 500);
  }
}

function resetGame() {
  userScore = 0;
  computerScore = 0;
  rounds = 0;
  document.getElementById("result").innerHTML = "";
  document.getElementById("scoreboard").innerHTML = "You: 0 | Computer: 0";
}
