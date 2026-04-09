const cells = document.querySelectorAll('.cell');
const message = document.getElementById('message');
const resetBtn = document.getElementById('reset');
const startBtn = document.getElementById('start-game');
const turnDisplay = document.getElementById('turn');
const nameXInput = document.getElementById('playerX');
const nameOInput = document.getElementById('playerO');
const nameXLabel = document.getElementById('nameX');
const nameOLabel = document.getElementById('nameO');
const scoreXLabel = document.getElementById('scoreX');
const scoreOLabel = document.getElementById('scoreO');
const timerLabel = document.getElementById('timer');
const winSound = document.getElementById('win-sound');
const clickSound = document.getElementById('click-sound');

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;
let scores = { X: 0, O: 0 };
let timer = 0;
let interval;

const winCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function startTimer() {
    clearInterval(interval);
    timer = 0;
    interval = setInterval(() => {
        timer++;
        timerLabel.textContent = timer;
    }, 1000);
}

function updateTurn() {
    const currentName = currentPlayer === "X" ? nameXLabel.textContent : nameOLabel.textContent;
    turnDisplay.textContent = `Tur: ${currentName} (${currentPlayer})`;
}

function checkWinner() {
    for (const combo of winCombos) {
        const [a,b,c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            gameOver = true;
            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");
            const winnerName = currentPlayer === "X" ? nameXLabel.textContent : nameOLabel.textContent;
            message.textContent = `${winnerName} vinner! 🎉`;
            scores[currentPlayer]++;
            scoreXLabel.textContent = scores["X"];
            scoreOLabel.textContent = scores["O"];
            winSound.play();
            clearInterval(interval);
            return;
        }
    }
    if (!board.includes("")) {
        gameOver = true;
        message.textContent = "Uavgjort!";
        clearInterval(interval);
    }
}

cells.forEach(cell => {
    cell.addEventListener('click', () => {
        const index = cell.getAttribute('data-index');
        if (board[index] === "" && !gameOver) {
            board[index] = currentPlayer;
            cell.textContent = currentPlayer;
            clickSound.play();
            checkWinner();
            if (!gameOver) {
                currentPlayer = currentPlayer === "X" ? "O" : "X";
                updateTurn();
            }
        }
    });
});

resetBtn.addEventListener('click', () => {
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("win");
    });
    gameOver = false;
    message.textContent = "";
    currentPlayer = "X";
    updateTurn();
    startTimer();
});

startBtn.addEventListener('click', () => {
    nameXLabel.textContent = nameXInput.value || "X";
    nameOLabel.textContent = nameOInput.value || "O";
    updateTurn();
    startTimer();
    document.getElementById('player-names').style.display = "none";
});