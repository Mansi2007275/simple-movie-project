import { useState } from "react";
import { movies } from "../data";
import MovieCard from "../components/MovieCard";
import "./Home.css";

export default function Home() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("high");

  const filtered = movies
    .filter((m) => m.title.toLowerCase().includes(search.toLowerCase()))
    .filter((m) => (genre === "All" ? true : m.genre === genre))
    .sort((a, b) =>
      sort === "high" ? b.rating - a.rating : a.rating - b.rating
    );

  return (
    <div className="home">
      <h1>Explore the Universe</h1>
      <div className="filters">
        <input
          type="text"
          placeholder="Search movies, series, or anime"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="All">All</option>
          <option value="Drama">Drama</option>
          <option value="Anime">Anime</option>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
          <option value="Crime">Crime</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="high">Rating (High to Low)</option>
          <option value="low">Rating (Low to High)</option>
        </select>
      </div>

      <div className="movie-grid">
        {filtered.map((m) => (
          <MovieCard key={m.title} movie={m} />
        ))}
      </div>
    </div>
  );
}
