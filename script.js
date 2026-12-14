// XO (Tic Tac Toe) - impossible level
// The computer uses the minimax algorithm, so it never makes a mistake.

var winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],   // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],   // columns
  [0, 4, 8], [2, 4, 6]               // diagonals
];

var boardDiv = document.getElementById('board');
var statusText = document.getElementById('status');
var cells = [];

var board = [];
var human = 'X';
var computer = 'O';
var gameOver = false;
var computerThinking = false;
var score = { you: 0, draw: 0, ai: 0 };

var xSvg = '<svg viewBox="0 0 100 100"><path class="mark x" pathLength="100" d="M22 22L78 78M78 22L22 78"/></svg>';
var oSvg = '<svg viewBox="0 0 100 100"><circle class="mark o" pathLength="100" cx="50" cy="50" r="30"/></svg>';


// create the 9 cells
for (var i = 0; i < 9; i++) {
  var cell = document.createElement('button');
  cell.className = 'cell';
  cell.setAttribute('aria-label', 'Cell ' + (i + 1));
  cell.addEventListener('click', handleClick.bind(null, i));
  boardDiv.appendChild(cell);
  cells.push(cell);
}


// returns the winner (and the winning line), a draw, or null if the game is still going
function checkResult(b) {
  for (var i = 0; i < winningLines.length; i++) {
    var a = winningLines[i][0];
    var c = winningLines[i][1];
    var d = winningLines[i][2];
    if (b[a] && b[a] === b[c] && b[a] === b[d]) {
      return { player: b[a], line: winningLines[i] };
    }
  }

  var full = b.every(function (x) { return x !== ''; });
  return full ? { player: 'draw' } : null;
}


// minimax with alpha-beta pruning
// depth is used so the computer prefers quick wins and slow losses
function minimax(b, computerTurn, depth, alpha, beta) {
  var result = checkResult(b);
  if (result) {
    if (result.player === computer) return 10 - depth;
    if (result.player === human) return depth - 10;
    return 0;
  }

  var best, score;

  if (computerTurn) {
    best = -Infinity;
    for (var i = 0; i < 9; i++) {
      if (b[i] === '') {
        b[i] = computer;
        score = minimax(b, false, depth + 1, alpha, beta);
        b[i] = '';
        best = Math.max(best, score);
        alpha = Math.max(alpha, best);
        if (beta <= alpha) break;
      }
    }
  } else {
    best = Infinity;
    for (var j = 0; j < 9; j++) {
      if (b[j] === '') {
        b[j] = human;
        score = minimax(b, true, depth + 1, alpha, beta);
        b[j] = '';
        best = Math.min(best, score);
        beta = Math.min(beta, best);
        if (beta <= alpha) break;
      }
    }
  }

  return best;
}


function findBestMove() {
  // first move of the game: any corner is fine, so pick a random one
  var empty = board.every(function (x) { return x === ''; });
  if (empty) {
    var corners = [0, 2, 6, 8];
    return corners[Math.floor(Math.random() * corners.length)];
  }

  var bestScore = -Infinity;
  var bestMove = -1;

  for (var i = 0; i < 9; i++) {
    if (board[i] === '') {
      board[i] = computer;
      var s = minimax(board, false, 1, -Infinity, Infinity);
      board[i] = '';
      if (s > bestScore) {
        bestScore = s;
        bestMove = i;
      }
    }
  }

  return bestMove;
}


function startGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  gameOver = false;
  computerThinking = false;

  cells.forEach(function (c) {
    c.innerHTML = '';
    c.disabled = false;
    c.classList.remove('win');
  });

  if (computer === 'X') {
    computerMove();
  } else {
    statusText.textContent = 'Your turn';
  }
}


// puts a mark on the board, returns true if that move ended the game
function placeMark(index, player) {
  board[index] = player;
  cells[index].innerHTML = player === 'X' ? xSvg : oSvg;
  cells[index].disabled = true;

  var result = checkResult(board);
  if (result) {
    endGame(result);
    return true;
  }
  return false;
}


function handleClick(index) {
  if (gameOver || computerThinking || board[index] !== '') return;

  var ended = placeMark(index, human);
  if (!ended) {
    computerMove();
  }
}


function computerMove() {
  computerThinking = true;
  statusText.textContent = 'AI is thinking...';

  // small delay so it feels like the computer is thinking
  setTimeout(function () {
    var move = findBestMove();
    computerThinking = false;
    var ended = placeMark(move, computer);
    if (!ended) {
      statusText.textContent = 'Your turn';
    }
  }, 450);
}


function endGame(result) {
  gameOver = true;

  cells.forEach(function (c) { c.disabled = true; });

  if (result.line) {
    result.line.forEach(function (i) { cells[i].classList.add('win'); });
  }

  if (result.player === 'draw') {
    score.draw++;
    statusText.textContent = 'Draw. That is the best result possible.';
  } else if (result.player === human) {
    score.you++;
    statusText.textContent = 'You won!';
  } else {
    score.ai++;
    statusText.textContent = 'AI wins. This level cannot be beaten.';
  }

  updateScore();
}


function updateScore() {
  document.getElementById('score-you').textContent = score.you;
  document.getElementById('score-draw').textContent = score.draw;
  document.getElementById('score-ai').textContent = score.ai;
}


function chooseSide(side) {
  human = side;
  computer = (side === 'X') ? 'O' : 'X';

  document.getElementById('btn-x').setAttribute('aria-pressed', side === 'X');
  document.getElementById('btn-o').setAttribute('aria-pressed', side === 'O');

  startGame();
}


// button events
document.getElementById('btn-x').addEventListener('click', function () { chooseSide('X'); });
document.getElementById('btn-o').addEventListener('click', function () { chooseSide('O'); });
document.getElementById('btn-new').addEventListener('click', startGame);
document.getElementById('btn-reset').addEventListener('click', function () {
  score = { you: 0, draw: 0, ai: 0 };
  updateScore();
  startGame();
});

startGame();