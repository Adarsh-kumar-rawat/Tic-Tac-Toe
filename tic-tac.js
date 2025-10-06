var board = Array(9).fill(null);
var isXNext = true;
var winner = null;
var gameMode = null;
var isComputerThinking = false;

function startGame(mode) {
    gameMode = mode;
    document.getElementById('menu').classList.add('hidden');
    document.getElementById('game').classList.remove('hidden');
    
    var modeText = mode === 'pvc' ? 'Player (X) vs Computer (O)' : 'Player vs Player';
    document.getElementById('gameModeText').textContent = modeText;
    
    initializeBoard();
    resetGame();
}

function backToMenu() {
    gameMode = null;
    document.getElementById('game').classList.add('hidden');
    document.getElementById('menu').classList.remove('hidden');
    resetGame();
}

function initializeBoard() {
    var boardElement = document.getElementById('board');
    boardElement.innerHTML = '';
    
    for (var i = 0; i < 9; i++) {
        var cell = document.createElement('button');
        cell.className = 'cell';
        cell.setAttribute('data-index', i);
        cell.onclick = function() {
            handleClick(parseInt(this.getAttribute('data-index')));
        };
        boardElement.appendChild(cell);
    }
}

function handleClick(index) {
    if (board[index] || winner || isComputerThinking) return;
    if (gameMode === 'pvc' && !isXNext) return;

    makeMove(index);
}

function makeMove(index) {
    board[index] = isXNext ? 'X' : 'O';
    updateBoard();
    
    winner = checkWinner();
    if (winner) {
        updateStatus();
        return;
    }

    isXNext = !isXNext;
    updateStatus();

    if (gameMode === 'pvc' && !isXNext && !winner) {
        isComputerThinking = true;
        updateStatus();
        setTimeout(function() {
            computerMove();
            isComputerThinking = false;
        }, 500);
    }
}

function computerMove() {
    var move = getBestMove();
    if (move !== null) {
        makeMove(move);
    }
}

function getBestMove() {
    var emptyCells = [];
    for (var i = 0; i < board.length; i++) {
        if (board[i] === null) {
            emptyCells.push(i);
        }
    }
    
    if (emptyCells.length === 0) return null;

    // Try to win
    for (var i = 0; i < emptyCells.length; i++) {
        var cell = emptyCells[i];
        board[cell] = 'O';
        if (checkWinner() === 'O') {
            board[cell] = null;
            return cell;
        }
        board[cell] = null;
    }

    // Try to block
    for (var i = 0; i < emptyCells.length; i++) {
        var cell = emptyCells[i];
        board[cell] = 'X';
        if (checkWinner() === 'X') {
            board[cell] = null;
            return cell;
        }
        board[cell] = null;
    }

    // Take center if available
    if (board[4] === null) return 4;

    // Random move
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

function checkWinner() {
    var lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        var a = line[0];
        var b = line[1];
        var c = line[2];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}

function updateBoard() {
    var cells = document.querySelectorAll('.cell');
    for (var i = 0; i < cells.length; i++) {
        var cell = cells[i];
        var index = parseInt(cell.getAttribute('data-index'));
        cell.textContent = board[index] || '';
        cell.className = 'cell';
        if (board[index]) {
            cell.classList.add('filled');
            cell.classList.add(board[index].toLowerCase());
        }
        cell.disabled = !!board[index] || !!winner;
    }
}

function updateStatus() {
    var statusElement = document.getElementById('status');
    statusElement.className = 'status';

    if (winner) {
        var winnerText = gameMode === 'pvc' && winner === 'O' ? 'Computer' : 'Player ' + winner;
        statusElement.textContent = '🎉 ' + winnerText + ' Wins! 🎉';
        statusElement.classList.add('winner');
    } else if (board.every(function(cell) { return cell !== null; })) {
        statusElement.textContent = "It's a Draw!";
        statusElement.classList.add('draw');
    } else if (isComputerThinking) {
        statusElement.innerHTML = '<span class="thinking">Computer is thinking...</span>';
    } else {
        var currentPlayer = isXNext ? 'X' : 'O';
        var className = isXNext ? 'current-x' : 'current-o';
        statusElement.innerHTML = 'Current Player: <span class="' + className + '">' + currentPlayer + '</span>';
    }
}

function resetGame() {
    board = Array(9).fill(null);
    isXNext = true;
    winner = null;
    isComputerThinking = false;
    updateBoard();
    updateStatus();
}