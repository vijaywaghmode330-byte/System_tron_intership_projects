import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import Board from './components/Board.jsx'
import Scoreboard from './components/Scoreboard.jsx'
import { createBoard, dropPiece, checkWinner, isBoardFull, aiMove, P1, P2 } from './gameLogic.js'

const MODES = ['2 Player', 'vs AI']

export default function App() {
  const [board, setBoard] = useState(createBoard())
  const [currentPlayer, setCurrentPlayer] = useState(P1)
  const [winner, setWinner] = useState(null)
  const [isDraw, setIsDraw] = useState(false)
  const [winCells, setWinCells] = useState([])
  const [scores, setScores] = useState({ p1: 0, p2: 0 })
  const [mode, setMode] = useState('2 Player')
  const [hoverCol, setHoverCol] = useState(null)
  const [lastDrop, setLastDrop] = useState(null)
  const [leaderboard, setLeaderboard] = useState([])
  const [playerNames, setPlayerNames] = useState({ p1: 'Player 1', p2: 'Player 2' })
  const [aiThinking, setAiThinking] = useState(false)
  const [gameOver, setGameOver] = useState(false)

  useEffect(() => { fetchLeaderboard() }, [])

  // AI move trigger
  useEffect(() => {
    if (mode === 'vs AI' && currentPlayer === P2 && !gameOver) {
      setAiThinking(true)
      const timer = setTimeout(() => {
        const col = aiMove(board)
        if (col !== null) handleDrop(col, true)
        setAiThinking(false)
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [currentPlayer, mode, gameOver])

  const fetchLeaderboard = async () => {
    try {
      const res = await axios.get('/api/games/leaderboard')
      setLeaderboard(res.data)
    } catch { setLeaderboard([]) }
  }

  const saveGameResult = async (winnerName) => {
    try {
      await axios.post('/api/games', {
        winner: winnerName,
        mode,
        timestamp: new Date().toISOString()
      })
      fetchLeaderboard()
    } catch {}
  }

  const handleDrop = useCallback((col, isAI = false) => {
    if (gameOver || board[0][col] !== null) return
    if (mode === 'vs AI' && currentPlayer === P2 && !isAI) return

    const result = dropPiece(board, col, currentPlayer)
    if (!result) return

    setLastDrop({ row: result.row, col })
    setBoard(result.board)

    const winResult = checkWinner(result.board)
    if (winResult) {
      setWinner(winResult.winner)
      setWinCells(winResult.cells)
      setGameOver(true)
      const winnerName = winResult.winner === P1
        ? playerNames.p1
        : mode === 'vs AI' ? 'AI' : playerNames.p2
      setScores(s => ({
        ...s,
        [winResult.winner === P1 ? 'p1' : 'p2']: (s[winResult.winner === P1 ? 'p1' : 'p2'] || 0) + 1
      }))
      saveGameResult(winnerName)
      return
    }

    if (isBoardFull(result.board)) {
      setIsDraw(true)
      setGameOver(true)
      return
    }

    setCurrentPlayer(prev => prev === P1 ? P2 : P1)
  }, [board, currentPlayer, gameOver, mode, playerNames])

  const resetGame = () => {
    setBoard(createBoard())
    setCurrentPlayer(P1)
    setWinner(null)
    setIsDraw(false)
    setWinCells([])
    setLastDrop(null)
    setGameOver(false)
    setAiThinking(false)
  }

  const resetAll = () => {
    resetGame()
    setScores({ p1: 0, p2: 0 })
  }

  const statusText = () => {
    if (isDraw) return "It's a Draw! 🤝"
    if (winner) {
      const name = winner === P1 ? playerNames.p1 : (mode === 'vs AI' ? 'AI' : playerNames.p2)
      return `${name} Wins! 🎉`
    }
    if (aiThinking) return 'AI is thinking...'
    const name = currentPlayer === P1 ? playerNames.p1 : (mode === 'vs AI' ? 'AI' : playerNames.p2)
    return `${name}'s Turn`
  }

  const statusColor = winner === P1 ? '#e50914' : winner === P2 ? '#f59e0b' : isDraw ? '#6366f1' : '#ffffff'

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4"
      style={{ background: 'radial-gradient(ellipse at top, #1a1a3e 0%, #0f0f1a 60%)' }}>

      {/* Background grid */}
      <div className="fixed inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <div className="relative z-10 w-full max-w-lg flex flex-col items-center gap-5">

        {/* Title */}
        <div className="text-center">
          <h1 className="font-['Press_Start_2P'] text-2xl sm:text-3xl text-white neon-title"
            style={{ textShadow: '0 0 20px #6366f1, 0 0 40px #6366f166' }}>
            CONNECT<span style={{ color: '#6366f1' }}>4</span>
          </h1>
          <p className="text-gray-500 text-xs mt-2 tracking-widest">MERN STACK GAME</p>
        </div>

        {/* Mode selector */}
        <div className="flex bg-white/5 rounded-xl p-1 gap-1 border border-white/10">
          {MODES.map(m => (
            <button key={m} onClick={() => { setMode(m); resetAll() }}
              className={`px-5 py-2 rounded-lg text-sm font-bold font-['Exo_2'] transition-all
                ${mode === m ? 'bg-[#6366f1] text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>
              {m}
            </button>
          ))}
        </div>

        {/* Player name inputs */}
        <div className="flex gap-3 w-full">
          <input value={playerNames.p1} onChange={e => setPlayerNames(p => ({ ...p, p1: e.target.value }))}
            className="flex-1 bg-white/5 border border-[#e5091433] text-white text-sm px-3 py-2 rounded-xl focus:outline-none focus:border-[#e50914] font-['Exo_2']"
            placeholder="Player 1 name" />
          {mode === '2 Player' ? (
            <input value={playerNames.p2} onChange={e => setPlayerNames(p => ({ ...p, p2: e.target.value }))}
              className="flex-1 bg-white/5 border border-[#f59e0b33] text-white text-sm px-3 py-2 rounded-xl focus:outline-none focus:border-[#f59e0b] font-['Exo_2']"
              placeholder="Player 2 name" />
          ) : (
            <div className="flex-1 bg-white/5 border border-[#f59e0b33] text-[#f59e0b] text-sm px-3 py-2 rounded-xl font-['Exo_2'] flex items-center gap-2">
              🤖 <span>AI Opponent</span>
            </div>
          )}
        </div>

        {/* Scoreboard */}
        <Scoreboard
          scores={scores}
          currentPlayer={currentPlayer}
          gameOver={gameOver}
          winner={winner}
          isDraw={isDraw}
        />

        {/* Status */}
        <div className="fade-up text-center py-2">
          <p className="font-['Exo_2'] text-lg font-bold" style={{ color: statusColor }}>
            {statusText()}
          </p>
        </div>

        {/* Game Board */}
        <Board
          board={board}
          onDrop={handleDrop}
          winCells={winCells}
          hoverCol={hoverCol}
          setHoverCol={setHoverCol}
          disabled={gameOver || aiThinking || (mode === 'vs AI' && currentPlayer === P2)}
          lastDrop={lastDrop}
        />

        {/* Game controls */}
        <div className="flex gap-3">
          <button onClick={resetGame}
            className="bg-[#6366f1] text-white font-bold font-['Exo_2'] px-6 py-3 rounded-xl hover:bg-[#4f46e5] transition-all hover:scale-105 shadow-lg"
            style={{ boxShadow: '0 4px 20px #6366f144' }}>
            New Game
          </button>
          <button onClick={resetAll}
            className="bg-white/10 text-white font-bold font-['Exo_2'] px-6 py-3 rounded-xl hover:bg-white/20 transition-all border border-white/10">
            Reset All
          </button>
        </div>

        {/* Leaderboard */}
        {leaderboard.length > 0 && (
          <div className="w-full rounded-2xl border border-white/10 overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.03)' }}>
            <div className="px-4 py-3 border-b border-white/10">
              <h3 className="text-white font-bold font-['Exo_2'] text-sm tracking-widest">🏆 LEADERBOARD</h3>
            </div>
            <div className="divide-y divide-white/5">
              {leaderboard.slice(0, 5).map((entry, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <span className="text-gray-500 font-['Exo_2'] text-sm w-5">#{i + 1}</span>
                    <span className="text-white font-medium font-['Exo_2'] text-sm">{entry._id}</span>
                  </div>
                  <span className="text-[#6366f1] font-bold font-['Exo_2']">{entry.count} wins</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Win overlay */}
        {(winner || isDraw) && (
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-20">
            <div className="text-center pointer-events-none">
              <div className="text-8xl mb-4 animate-bounce">
                {isDraw ? '🤝' : '🎉'}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
