export default function Scoreboard({ scores, currentPlayer, gameOver, winner, isDraw }) {
  return (
    <div className="flex gap-4 w-full max-w-sm mx-auto">
      {[
        { player: 1, label: 'Player 1', chipClass: 'player1-chip', color: '#e50914' },
        { player: 2, label: 'Player 2 / AI', chipClass: 'player2-chip', color: '#f59e0b' },
      ].map(({ player, label, chipClass, color }) => {
        const isActive = currentPlayer === player && !gameOver
        const isWinner = winner === player
        return (
          <div
            key={player}
            className={`flex-1 rounded-2xl p-4 border-2 transition-all duration-300
              ${isWinner ? 'scale-105' : ''}
              ${isActive ? 'border-opacity-100' : 'border-opacity-20'}`}
            style={{
              background: isActive ? `${color}18` : '#ffffff08',
              borderColor: isActive || isWinner ? color : '#ffffff20',
              boxShadow: isWinner ? `0 0 24px ${color}66` : 'none',
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-5 h-5 rounded-full ${chipClass} flex-shrink-0`} />
              <span className="text-white text-xs font-bold font-['Exo_2'] truncate">{label}</span>
              {isActive && <span className="text-xs animate-pulse ml-auto">▶</span>}
              {isWinner && <span className="text-lg ml-auto">🏆</span>}
            </div>
            <div className="text-3xl font-black font-['Exo_2']" style={{ color }}>
              {scores[`p${player}`] || 0}
            </div>
            <div className="text-xs text-gray-500 mt-0.5">wins</div>
          </div>
        )
      })}
    </div>
  )
}
