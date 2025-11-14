const gameBoard = document.querySelector("#gameboard");
const infoDisplay = document.querySelector("#info");
const startCells = ["", "", "", "", "", "", "", "", ""];
let go = "player_1";
infoDisplay.textContent = "Player 1  goes first";
function createBoard() {
  startCells.forEach((_cell, index) => {
    const cellElement = document.createElement("div");
    cellElement.classList.add("square");

    gameBoard.append(cellElement);
    cellElement.id = index;
    cellElement.addEventListener("click", addGo);
  });
}
createBoard();
function addGo(e) {
  const goDisplay = document.createElement("div");
  goDisplay.classList.add(go);
  e.target.append(goDisplay);

  go = go === "player_1" ? "player_2" : "player_1";
  infoDisplay.textContent = "it is now  " + go + "'s go";
  e.target.removeEventListener("click", addGo);
  checkScore();
}
function checkScore() {
  const allSquares = document.querySelectorAll(".square");
  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  winningCombos.forEach((array) => {
    const oneWins = array.every((cell) =>
      allSquares[cell].firstChild?.classList.contains("player_1")
    );
    if (oneWins) {
      infoDisplay.textContent = "Player 1 Wins!";
    }
  });
  winningCombos.forEach((array) => {
    const twoWins = array.every((cell) =>
      allSquares[cell].firstChild?.classList.contains("player_2")
    );
    if (twoWins) {
      infoDisplay.textContent = "Player 2 Wins!";
    }
  });
}
