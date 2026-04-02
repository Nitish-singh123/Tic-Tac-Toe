const cells = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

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

function playSound(type = "click") {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  const audio = playSound.audio || (playSound.audio = new AudioContextClass());
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = type === "win" ? "triangle" : "sine";
  oscillator.frequency.value = type === "win" ? 660 : 440;
  gain.gain.value = 0.05;

  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + (type === "win" ? 0.25 : 0.08));
}

function updateStatus(message) {
  statusEl.textContent = message;
}

function checkWinner() {
  for (const combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
}

function handleEndGame(message, combo = []) {
  gameActive = false;
  updateStatus(message);
  combo.forEach((index) => cells[index].classList.add("winning"));
  cells.forEach((cell) => (cell.disabled = true));
  playSound("win");
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;
  playSound("click");

  const winCombo = checkWinner();
  if (winCombo) {
    handleEndGame(`Player ${currentPlayer} Wins!`, winCombo);
    return;
  }

  if (board.every((value) => value)) {
    gameActive = false;
    updateStatus("It's a Draw!");
    playSound("win");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(`Player ${currentPlayer}'s Turn`);
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "winning");
  });

  updateStatus("Player X's Turn");
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);

updateStatus("Player X's Turn");
