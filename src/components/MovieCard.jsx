function MovieCard({ movie, onDelete, onToggle }) {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <span className="poster-icon">🎬</span>
        <span className="movie-year">{movie.year}</span>
      </div>

      <div className="movie-details">
        <span className="movie-genre">{movie.genre}</span>

        <h3>{movie.title}</h3>

        <div className="movie-rating">
          ⭐ {movie.rating}/10
        </div>

        <div className="movie-actions">
          <button
            className={movie.watched ? "watched-btn" : "watch-btn"}
            onClick={() => onToggle(movie.id)}
          >
            {movie.watched ? "✓ Watched" : "Mark Watched"}
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(movie.id)}
            title="Delete Movie"
          >
            🗑
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;