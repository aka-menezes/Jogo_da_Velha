const WINS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

let board, current, over;
let scores = { X: 0, O: 0, D: 0 };

const statusEl = document.getElementById('ttt-status');
const boardEl  = document.getElementById('ttt-board');

function borderClasses(i) {
  const c = [];
  if ([0,1,3,4,6,7].includes(i)) c.push('border-right');
  if ([0,1,2,3,4,5].includes(i)) c.push('border-bottom');
  return c;
}

function initBoard() {
  board   = Array(9).fill(null);
  current = 'X';
  over    = false;
  boardEl.innerHTML = '';

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('button');
    cell.className = 'cell ' + borderClasses(i).join(' ');
    cell.dataset.i  = i;

    const mark = document.createElement('span');
    mark.className = 'cell-mark';
    cell.appendChild(mark);
    cell.addEventListener('click', () => play(i));
    boardEl.appendChild(cell);
  }

  setStatus();
}

function setStatus() {
  if (over) return;
  statusEl.textContent = 'Vez do ' + current;
  statusEl.className   = current === 'X' ? 'x-turn' : 'o-turn';
}

function play(i) {
  if (over || board[i]) return;

  board[i] = current;
  const cell = boardEl.children[i];
  const mark = cell.querySelector('.cell-mark');
  mark.textContent = current;
  mark.classList.add(current.toLowerCase());
  cell.classList.add('played');
  setTimeout(() => mark.classList.add('shown'), 10);

  const winLine = WINS.find(line => line.every(j => board[j] === current));
  if (winLine) {
    over = true;
    scores[current]++;
    updateScores();
    winLine.forEach(j => boardEl.children[j].classList.add('win-cell'));
    statusEl.textContent = '🏆 ' + current + ' venceu!';
    statusEl.className   = 'win';
    return;
  }

  if (board.every(Boolean)) {
    over = true;
    scores.D++;
    updateScores();
    statusEl.textContent = 'Empate!';
    statusEl.className   = 'draw';
    return;
  }

  current = current === 'X' ? 'O' : 'X';
  setStatus();
}

function updateScores() {
  document.getElementById('score-x').textContent = scores.X;
  document.getElementById('score-o').textContent = scores.O;
  document.getElementById('score-d').textContent = scores.D;
}

document.getElementById('ttt-restart').addEventListener('click', initBoard);
initBoard();