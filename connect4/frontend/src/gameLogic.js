// Connect 4 game logic utilities

export const ROWS = 6
export const COLS = 7
export const EMPTY = null
export const P1 = 1
export const P2 = 2

export const createBoard = () =>
  Array.from({ length: ROWS }, () => Array(COLS).fill(EMPTY))

export const dropPiece = (board, col, player) => {
  const newBoard = board.map(r => [...r])
  for (let row = ROWS - 1; row >= 0; row--) {
    if (newBoard[row][col] === EMPTY) {
      newBoard[row][col] = player
      return { board: newBoard, row }
    }
  }
  return null // column full
}

export const checkWinner = (board) => {
  const winning = []

  const check = (r, c, dr, dc) => {
    const p = board[r][c]
    if (!p) return false
    const cells = [[r, c]]
    for (let i = 1; i < 4; i++) {
      const nr = r + dr * i, nc = c + dc * i
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || board[nr][nc] !== p) return false
      cells.push([nr, nc])
    }
    cells.forEach(cell => winning.push(cell.join(',')))
    return p
  }

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const w = check(r, c, 0, 1) || check(r, c, 1, 0) ||
                check(r, c, 1, 1) || check(r, c, 1, -1)
      if (w) return { winner: w, cells: [...new Set(winning)] }
    }
  }
  return null
}

export const isBoardFull = (board) =>
  board[0].every(cell => cell !== EMPTY)

// Simple AI: tries to win, blocks, else random
export const aiMove = (board) => {
  // Try to win
  for (let c = 0; c < COLS; c++) {
    const result = dropPiece(board, c, P2)
    if (result) {
      const win = checkWinner(result.board)
      if (win && win.winner === P2) return c
    }
  }
  // Block player 1
  for (let c = 0; c < COLS; c++) {
    const result = dropPiece(board, c, P1)
    if (result) {
      const win = checkWinner(result.board)
      if (win && win.winner === P1) return c
    }
  }
  // Prefer center columns
  const preferred = [3, 2, 4, 1, 5, 0, 6]
  for (const c of preferred) {
    if (board[0][c] === EMPTY) return c
  }
  return null
}
