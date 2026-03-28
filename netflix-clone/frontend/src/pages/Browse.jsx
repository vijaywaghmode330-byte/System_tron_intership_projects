import { useState, useEffect } from 'react'
import axios from 'axios'
import MovieRow from '../components/MovieRow'
import MovieCard from '../components/MovieCard'

const GENRES = ['All', 'Action', 'Drama', 'Comedy', 'Thriller', 'Horror', 'Sci-Fi', 'Romance']

// Fallback movies if backend is unavailable
const FALLBACK_MOVIES = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: ['Inception', 'The Dark Knight', 'Interstellar', 'Avengers', 'The Matrix',
    'Joker', 'Parasite', 'Dune', 'Oppenheimer', 'Barbie',
    'Spider-Man', 'Black Panther', 'Doctor Strange', 'Thor', 'Iron Man',
    'Guardians', 'Ant-Man', 'Captain America', 'Wonder Woman', 'Aquaman'][i],
  genre: GENRES[1 + (i % 7)],
  rating: (7 + Math.random() * 2).toFixed(1),
  year: 2019 + (i % 6),
  thumbnail: `https://picsum.photos/seed/movie${i}/300/450`
}))

export default function Browse() {
  const [movies, setMovies] = useState([])
  const [myList, setMyList] = useState([])
  const [activeGenre, setActiveGenre] = useState('All')
  const [search, setSearch] = useState('')
  const [featured, setFeatured] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMovies()
  }, [])

  const fetchMovies = async () => {
    try {
      const res = await axios.get('/api/movies')
      const data = res.data.length > 0 ? res.data : FALLBACK_MOVIES
      setMovies(data)
      setFeatured(data[0])
    } catch {
      setMovies(FALLBACK_MOVIES)
      setFeatured(FALLBACK_MOVIES[0])
    } finally {
      setLoading(false)
    }
  }

  const handleAddToList = (movie) => {
    setMyList(prev =>
      prev.some(m => (m._id || m.id) === (movie._id || movie.id))
        ? prev.filter(m => (m._id || m.id) !== (movie._id || movie.id))
        : [...prev, movie]
    )
  }

  const filtered = movies.filter(m => {
    const matchGenre = activeGenre === 'All' || m.genre === activeGenre
    const matchSearch = m.title?.toLowerCase().includes(search.toLowerCase())
    return matchGenre && matchSearch
  })

  const rows = [
    { title: '🔥 Trending Now', movies: movies.slice(0, 8) },
    { title: '⭐ Top Rated', movies: [...movies].sort((a,b) => b.rating - a.rating).slice(0, 8) },
    { title: '🎬 New Releases', movies: [...movies].sort((a,b) => b.year - a.year).slice(0, 8) },
    { title: '📋 My List', movies: myList },
  ]

  if (loading) return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center pt-16">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#E50914] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400">Loading movies...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#141414] pt-16">
      {/* Featured Banner */}
      {featured && (
        <div className="relative h-80 md:h-96 mb-8"
          style={{
            backgroundImage: `url(${featured.thumbnail || `https://picsum.photos/seed/${featured.id}/1600/900`})`,
            backgroundSize: 'cover', backgroundPosition: 'center top'
          }}>
          <div className="hero-gradient absolute inset-0" />
          <div className="relative z-10 flex items-end h-full px-6 md:px-16 pb-8">
            <div>
              <p className="text-[#E50914] text-xs font-bold tracking-widest mb-2 uppercase">Featured</p>
              <h1 className="text-white text-3xl md:text-5xl font-['Bebas_Neue'] mb-3">{featured.title}</h1>
              <div className="flex items-center gap-3 text-sm text-gray-300 mb-4">
                <span className="text-green-400 font-bold">★ {featured.rating}</span>
                <span>{featured.year}</span>
                <span className="border border-gray-500 px-1.5 py-0.5 text-xs">{featured.genre}</span>
              </div>
              <div className="flex gap-3">
                <button className="bg-white text-black font-bold px-6 py-2 rounded flex items-center gap-2 hover:bg-gray-200">▶ Play</button>
                <button onClick={() => handleAddToList(featured)}
                  className="bg-gray-700/80 text-white font-bold px-6 py-2 rounded flex items-center gap-2 hover:bg-gray-600/80 backdrop-blur-sm">
                  {myList.some(m=>(m._id||m.id)===(featured._id||featured.id)) ? '✓ In List' : '+ My List'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search & Filter */}
      <div className="px-6 md:px-16 mb-6">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full md:w-80 bg-[#1f1f1f] border border-gray-700 text-white px-4 py-2 rounded-lg mb-4 focus:outline-none focus:border-[#E50914]"
        />
        <div className="flex gap-2 flex-wrap">
          {GENRES.map(g => (
            <button key={g} onClick={() => setActiveGenre(g)}
              className={`genre-pill px-4 py-1.5 rounded-full text-sm border font-medium transition-all
                ${activeGenre === g ? 'bg-[#E50914] border-[#E50914] text-white' : 'border-gray-600 text-gray-300 hover:border-white hover:text-white'}`}>
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Search results or rows */}
      {search || activeGenre !== 'All' ? (
        <div className="px-6 md:px-16 mb-8">
          <h2 className="text-white text-lg font-bold mb-4">
            {filtered.length} results {search && `for "${search}"`}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {filtered.map(movie => (
              <MovieCard key={movie._id || movie.id} movie={movie}
                onAddToList={handleAddToList}
                isInList={myList.some(m => (m._id||m.id) === (movie._id||movie.id))} />
            ))}
          </div>
        </div>
      ) : (
        rows.map(row => row.movies.length > 0 && (
          <MovieRow key={row.title} title={row.title} movies={row.movies}
            myList={myList} onAddToList={handleAddToList} />
        ))
      )}
    </div>
  )
}
