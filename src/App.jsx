import React, { useState, useMemo } from "react";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import MovieCard from "./components/MovieCard";
import MovieForm from "./components/MovieForm";
import useMovies from "./hooks/useMovies";

import "./App.css";

function App() {
  const {
    movies,
    stats,
    addMovie,
    deleteMovie,
    toggleWatched,
  } = useMovies();

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [status, setStatus] = useState("All");

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesGenre =
        genre === "All" || movie.genre === genre;

      const matchesStatus =
        status === "All" ||
        (status === "Watched" && movie.watched) ||
        (status === "Pending" && !movie.watched);

      return matchesSearch && matchesGenre && matchesStatus;
    });
  }, [movies, search, genre, status]);

  return (
    <div className="app">
      <Navbar />

      <main className="container" id="home">
        <Dashboard stats={stats} />

        <div className="content-layout">
          <aside className="sidebar">
            <MovieForm onAddMovie={addMovie} />
          </aside>

          <section className="collection-section" id="movies">
            <div className="collection-heading">
              <div>
                <p className="eyebrow">YOUR PERSONAL LIBRARY</p>
                <h2>My Movie Collection</h2>
                <p>All your favourite stories in one place.</p>
              </div>

              <span className="collection-count">
                {filteredMovies.length} Movies
              </span>
            </div>

            <div className="filter-bar">
              <input
                type="text"
                placeholder="🔍 Search movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              >
                <option value="All">All Genres</option>
                <option value="Action">Action</option>
                <option value="Romance">Romance</option>
                <option value="Comedy">Comedy</option>
                <option value="Thriller">Thriller</option>
                <option value="Sci-Fi">Sci-Fi</option>
                <option value="Horror">Horror</option>
                <option value="Drama">Drama</option>
                <option value="Animation">Animation</option>
              </select>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Watched">Watched</option>
                <option value="Pending">Pending</option>
              </select>
            </div>

            <div className="movie-grid">
              {filteredMovies.length > 0 ? (
                filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onDelete={deleteMovie}
                    onToggle={toggleWatched}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <span>🎬</span>
                  <h3>No movies found!</h3>
                  <p>Try another search or add a new movie.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer id="about">
        <p>🎬 CineVault — Every Story Deserves a Place.</p>
        <span>Made with React & ❤️</span>
      </footer>
    </div>
  );
}

export default App;