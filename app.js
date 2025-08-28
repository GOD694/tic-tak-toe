// Game state variables
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let playerXScore = 0;
let playerOScore = 0;

// DOM elements
const cells = document.querySelectorAll('[data-cell]');
const gameStatus = document.getElementById('gameStatus');
const resetBtn = document.getElementById('resetBtn');
const newGameBtn = document.getElementById('newGameBtn');
const playerXScoreElement = document.getElementById('playerXScore');
const playerOScoreElement = document.getElementById('playerOScore');

// Winning combinations
const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
];

// Initialize the game
function initGame() {
    
    
    cells.forEach((cell, index) => {
        console.log(cell,index);
        
        
        cell.addEventListener('click', () => handleCellClick(index));
    });
    
    resetBtn.addEventListener('click', resetGame);
    newGameBtn.addEventListener('click', newGame);
    
    updateGameStatus();
}

// Handle cell click
function handleCellClick(index) {
    if (gameBoard[index] !== '' || !gameActive) return;
    
    gameBoard[index] = currentPlayer;
    cells[index].textContent = currentPlayer;
    cells[index].classList.add(currentPlayer.toLowerCase());
    
    if (checkWin(currentPlayer)) {
        handleWin();
    } else if (checkDraw()) {
        handleDraw();
    } else {
        switchPlayer();
    }
}

// Check for win
function checkWin(player) {
    return winningCombinations.some(combination => {
        return combination.every(index => {
            return gameBoard[index] === player;
        });
    });
}

// Check for draw
function checkDraw() {
    return gameBoard.every(cell => cell !== '');
}

// Handle win
function handleWin() {
    gameActive = false;
    gameStatus.textContent = `Player ${currentPlayer} wins!`;
    
    // Highlight winning cells
    const winningCombination = winningCombinations.find(combination => {
        return combination.every(index => gameBoard[index] === currentPlayer);
    });
    
    winningCombination.forEach(index => {
        cells[index].classList.add('winning');
    });
    
    // Update score
    if (currentPlayer === 'X') {
        playerXScore++;
        playerXScoreElement.textContent = playerXScore;
    } else {
        playerOScore++;
        playerOScoreElement.textContent = playerOScore;
    }
}

// Handle draw
function handleDraw() {
    gameActive = false;
    gameStatus.textContent = "It's a draw!";
}

// Switch player
function switchPlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateGameStatus();
}

// Update game status
function updateGameStatus() {
    if (gameActive) {
        gameStatus.textContent = `Player ${currentPlayer}'s turn`;
    }
}

// Reset game
function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'winning');
    });
    
    updateGameStatus();
}

// New game (reset scores)
function newGame() {
    playerXScore = 0;
    playerOScore = 0;
    playerXScoreElement.textContent = '0';
    playerOScoreElement.textContent = '0';
    resetGame();
}

// Start the game when DOM is loaded
document.addEventListener('DOMContentLoaded', initGame);



