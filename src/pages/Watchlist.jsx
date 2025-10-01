// export default function Watchlist() {
//   return (
//     <div style={{ textAlign: "center", padding: "50px" }}>
//       <h1>Watchlist</h1>
//       <p>Your saved movies will appear here.</p>
//     </div>
//   );
// }

import { useWatchlist } from "../Context/WatchlistContext";

export default function Watchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>🎥 Watchlist</h1>

      {watchlist.length === 0 ? (
        <p>Your saved movies will appear here.</p>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {watchlist.map((movie) => (
            <div
              key={movie.title}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "10px",
                width: "200px",
                textAlign: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={movie.image}
                alt={movie.title}
                style={{ width: "100%", borderRadius: "10px" }}
              />
              <h3>{movie.title}</h3>
              <p>{movie.year}</p>
              <p>⭐ {movie.rating}</p>
              <button
                onClick={() => removeFromWatchlist(movie.title)}
                style={{
                  marginTop: "5px",
                  backgroundColor: "#ff4757",
                  color: "#fff",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
