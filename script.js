let board = [];
let currentPlayer = 'X';
let gameOver = false;
let winCells = [];

function createBoard() {
  board = [];
  for (let r = 0; r < 3; r++) {
    board[r] = [];
    for (let c = 0; c < 3; c++) {
      board[r][c] = '';
    }
  }
}

function checkWinner() {
  for (let r = 0; r < 3; r++) {
    if (board[r][0] && board[r][0] === board[r][1] && board[r][1] === board[r][2])
      return [[r,0],[r,1],[r,2]];
  }
  for (let c = 0; c < 3; c++) {
    if (board[0][c] && board[0][c] === board[1][c] && board[1][c] === board[2][c])
      return [[0,c],[1,c],[2,c]];
  }
  if (board[0][0] && board[0][0] === board[1][1] && board[1][1] === board[2][2])
    return [[0,0],[1,1],[2,2]];
  if (board[0][2] && board[0][2] === board[1][1] && board[1][1] === board[2][0])
    return [[0,2],[1,1],[2,0]];
  return null;
}

function isFull() {
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++)
      if (!board[r][c]) return false;
  return true;
}

function printBoard() {
  let output = '';
  for (let r = 0; r < 3; r++) {
    let row = '';
    for (let c = 0; c < 3; c++) {
      row += (board[r][c] || '.') + ' ';
    }
    output += row.trim() + '\n';
  }
  console.log(output);
  document.getElementById('board-log').textContent = output;
}

function renderBoard() {
  const boardEl = document.getElementById('board');
  boardEl.innerHTML = '';

  for (let r = 0; r < 3; r++) {
    const rowEl = document.createElement('div');
    rowEl.className = 'row';

    for (let c = 0; c < 3; c++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      const val = board[r][c];

      if (val) {
        cell.textContent = val;
        cell.classList.add('taken', val.toLowerCase());
      }

      if (winCells.some(([wr, wc]) => wr === r && wc === c)) {
        cell.classList.add('win');
      }

      if (!gameOver && !val) {
        cell.addEventListener('click', () => makeMove(r, c));
      }

      rowEl.appendChild(cell);
    }

    boardEl.appendChild(rowEl);
  }
}

function setStatus(msg) {
  document.getElementById('status').textContent = msg;
}

function makeMove(row, col) {
  if (gameOver || board[row][col]) return;

  board[row][col] = currentPlayer;
  printBoard();

  const winner = checkWinner();
  if (winner) {
    winCells = winner;
    gameOver = true;
    renderBoard();
    setStatus(`მოთამაშე ${currentPlayer} გაიმარჯვა! `);
    return;
  }

  if (isFull()) {
    gameOver = true;
    renderBoard();
    setStatus('ფრე! 🤝');
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  renderBoard();
  setStatus(`მოთამაშე ${currentPlayer}-ის ჯერია`);
}

function restart() {
  createBoard();
  currentPlayer = 'X';
  gameOver = false;
  winCells = [];
  document.getElementById('board-log').textContent = '';
  setStatus('მოთამაშე X-ის ჯერია');
  renderBoard();
}

document.getElementById('restart').addEventListener('click', restart);

createBoard();
renderBoard();