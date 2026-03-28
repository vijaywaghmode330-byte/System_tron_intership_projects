import { ROWS, COLS, EMPTY, P1, P2 } from '../gameLogic.js'

export default function Board({ board, onDrop, winCells, hoverCol, setHoverCol, disabled, lastDrop }) {
  const isWinCell = (r, c) => winCells.includes(`${r},${c}`)
  const isLastDrop = (r, c) => lastDrop && lastDrop.row === r && lastDrop.col === c

  return (
    <div className="select-none">
      {/* Column hover indicators */}
      <div className="flex gap-2 mb-1 px-1">
        {Array.from({ length: COLS }).map((_, c) => (
          <div key={c} className="flex-1 flex justify-center h-6">
            {hoverCol === c && !disabled && (
              <div className="w-4 h-4 rounded-full player1-chip mt-1 opacity-80 transition-all" />
            )}
          </div>
        ))}
      </div>

      {/* Board */}
      <div
        className="rounded-2xl p-3 inline-block"
        style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)', boxShadow: '0 8px 40px #1e3a8a88, inset 0 1px 0 #3b82f644' }}
      >
        <div className="flex flex-col gap-2">
          {board.map((row, r) => (
            <div key={r} className="flex gap-2">
              {row.map((cell, c) => (
                <button
                  key={c}
                  disabled={disabled || board[0][c] !== EMPTY}
                  onClick={() => onDrop(c)}
                  onMouseEnter={() => setHoverCol(c)}
                  onMouseLeave={() => setHoverCol(null)}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full focus:outline-none transition-transform hover:scale-105 disabled:cursor-default"
                  style={{
                    background: cell === EMPTY
                      ? 'radial-gradient(circle at 40% 40%, #1e2d6b, #0f1a4a)'
                      : undefined,
                    boxShadow: cell === EMPTY ? 'inset 0 2px 6px #00000066' : undefined,
                  }}
                >
                  {cell !== EMPTY && (
                    <div
                      className={`w-full h-full rounded-full
                        ${cell === P1 ? 'player1-chip' : 'player2-chip'}
                        ${isLastDrop(r, c) ? 'cell-drop' : ''}
                        ${isWinCell(r, c) ? (cell === P1 ? 'win-cell win-chip-1' : 'win-cell win-chip-2') : ''}
                      `}
                    />
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
