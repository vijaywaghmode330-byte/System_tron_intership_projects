import MovieCard from './MovieCard'

export default function MovieRow({ title, movies, myList, onAddToList }) {
  return (
    <div className="mb-8">
      <h2 className="text-white text-lg font-bold mb-3 px-6 md:px-16">{title}</h2>
      <div className="row-scroll flex gap-3 px-6 md:px-16 pb-2">
        {movies.map((movie) => (
          <MovieCard
            key={movie._id || movie.id}
            movie={movie}
            onAddToList={onAddToList}
            isInList={myList?.some(m => (m._id || m.id) === (movie._id || movie.id))}
          />
        ))}
      </div>
    </div>
  )
}
