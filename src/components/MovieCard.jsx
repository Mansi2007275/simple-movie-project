import "./MovieCard.css";
import { useWatchlist } from "../Context/WatchlistContext";

export default function MovieCard({ movie }) {
  const { addToWatchlist } = useWatchlist();

  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} className="movie-image" />

      <div className="movie-info">
        <div className="movie-title">{movie.title}</div>
        <div className="movie-details">
          <span className="movie-year">{movie.year}</span>
          <span className="movie-rating">⭐ {movie.rating}</span>
        </div>

        <button className="add-btn" onClick={() => addToWatchlist(movie)}>
          + Save to Watchlist
        </button>
      </div>
    </div>
  );
}
