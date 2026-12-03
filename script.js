// ---------- 1. Variables ----------

// Get the HTML elements we need to work with
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// The board is an array of 9 empty spots (index 0 to 8)
let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";   // X always starts
let gameOver = false;      // becomes true when someone wins or it's a draw

// All 8 ways to win (each is a list of 3 cell positions)
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],   // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],   // columns
  [0, 4, 8], [2, 4, 6]               // diagonals
];

// ---------- 2. Handle a player's move ----------
function handleMove(event) {
  const cell = event.target;
  const index = cell.dataset.index;   // which cell was clicked (0-8)

  // Ignore the click if the cell is taken or the game has ended
  if (board[index] !== "" || gameOver) {
    return;
  }

  // Save the move in the array and show it on screen
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());  // adds class "x" or "o"
  cell.disabled = true;                             // blocks clicking again

  // Check the result of this move
  if (checkWin()) {
    statusText.textContent = "Player " + currentPlayer + " wins! 🎉";
    gameOver = true;
  } else if (checkDraw()) {
    statusText.textContent = "It's a draw! 🤝";
    gameOver = true;
  } else {
    switchPlayer();
  }
}

// ---------- 3. Check for a win ----------
function checkWin() {
  // Look at each winning combination one by one
  for (let i = 0; i < winningCombinations.length; i++) {
    const a = winningCombinations[i][0];
    const b = winningCombinations[i][1];
    const c = winningCombinations[i][2];

    // Win = the 3 cells are not empty and all match
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      // Highlight the three winning cells
      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");
      return true;
    }
  }
  return false;
}

// ---------- 4. Check for a draw ----------
function checkDraw() {
  // Draw = no empty cell is left (we only call this after checking for a win)
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      return false;   // found an empty cell, game continues
    }
  }
  return true;
}

// ---------- 5. Switch players ----------
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// ---------- 6. Restart the game ----------
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "Player X's turn";

  // Clear every cell on screen
  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].disabled = false;
    cells[i].classList.remove("x", "o", "winner");
  }
}

// ---------- 7. Event listeners ----------
// Run handleMove whenever any cell is clicked
for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", handleMove);
}

// Run restartGame when the button is clicked
restartButton.addEventListener("click", restartGame);
