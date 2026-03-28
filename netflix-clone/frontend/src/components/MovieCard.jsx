import { useState } from 'react'

export default function MovieCard({ movie, onAddToList, isInList }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="movie-card relative rounded-md overflow-hidden cursor-pointer flex-shrink-0 w-40 md:w-48"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={movie.thumbnail || `https://picsum.photos/seed/${movie._id || movie.id}/300/450`}
        alt={movie.title}
        className="w-full h-28 md:h-36 object-cover"
        onError={(e) => { e.target.src = `https://picsum.photos/seed/${movie.title}/300/450` }}
      />

      {/* Hover overlay */}
      {hovered && (
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent flex flex-col justify-end p-2">
          <p className="text-white text-xs font-bold truncate">{movie.title}</p>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-green-400 text-xs">★ {movie.rating || '8.2'}</span>
            <span className="text-gray-400 text-xs">• {movie.year || '2024'}</span>
          </div>
          <div className="flex gap-1 mt-2">
            <button className="bg-white text-black text-xs px-2 py-0.5 rounded font-bold hover:bg-gray-200 flex-1">
              ▶ Play
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onAddToList && onAddToList(movie) }}
              className={`text-xs px-2 py-0.5 rounded border font-bold flex-shrink-0 transition-colors
                ${isInList ? 'bg-[#E50914] border-[#E50914] text-white' : 'border-white text-white hover:bg-white/20'}`}
            >
              {isInList ? '✓' : '+'}
            </button>
          </div>
        </div>
      )}

      {!hovered && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-2 py-1">
          <p className="text-white text-xs truncate">{movie.title}</p>
        </div>
      )}
    </div>
  )
}
