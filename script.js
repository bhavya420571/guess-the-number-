let magicNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const guess = parseInt(document.getElementById("guessInput").value);
  const feedback = document.getElementById("feedback");
  attempts++;
  document.getElementById("attempts").textContent = `Attempts: ${attempts}`;

  if (guess === magicNumber) {
    feedback.textContent = "🎉 Correct! You guessed the magic number!";
    feedback.style.color = "green";
  } else if (guess < magicNumber) {
    feedback.textContent = "📉 Too low! Try again.";
    feedback.style.color = "blue";
  } else {
    feedback.textContent = "📈 Too high! Try again.";
    feedback.style.color = "orange";
  }
}

function resetGame() {
  magicNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("feedback").textContent = "";
  document.getElementById("attempts").textContent = "Attempts: 0";
  document.getElementById("guessInput").value = "";
}