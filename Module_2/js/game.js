requireUser();

// Грати можна лише після проходження тесту на максимум
if (localStorage.getItem("testPassed") !== "true") {
  location.href = "test.html";
}

const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("#status");
const message = document.querySelector("#message");
const restartButton = document.querySelector("#restartButton");

let currentPlayer = "X";
let gameActive = true;
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let score = { X: 0, O: 0, draw: 0 };

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

cells.forEach(function (cell, index) {
  cell.addEventListener("click", function () {
    if (cell.textContent !== "" || !gameActive) {
      return;
    }

    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    gameBoard[index] = currentPlayer;

    const winLine = checkWinner();

    if (winLine) {
      winLine.forEach(function (i) {
        cells[i].classList.add("win");
      });
      finishGame("Переміг гравець " + currentPlayer + "!");
      score[currentPlayer]++;
    } else if (!gameBoard.includes("")) {
      finishGame("Нічия!");
      score.draw++;
    } else {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      statusText.textContent = "Хід: " + currentPlayer;
    }

    updateScore();
  });
});

function checkWinner() {
  for (const combination of winningCombinations) {
    const [a, b, c] = combination;
    if (gameBoard[a] !== "" &&
        gameBoard[a] === gameBoard[b] &&
        gameBoard[a] === gameBoard[c]) {
      return combination;
    }
  }
  return null;
}

function finishGame(text) {
  gameActive = false;
  message.textContent = text;
  statusText.textContent = "Гру завершено";
  completeTask(GAME_TASK);      // остання справа зі списку виконана
}

function updateScore() {
  document.querySelector("#scoreX").textContent = score.X;
  document.querySelector("#scoreO").textContent = score.O;
  document.querySelector("#scoreDraw").textContent = score.draw;
}

restartButton.addEventListener("click", function () {
  gameBoard = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.className = "cell";
  });
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Хід: X";
  message.textContent = "";
});

document.querySelector("#logoutButton").addEventListener("click", logout);
