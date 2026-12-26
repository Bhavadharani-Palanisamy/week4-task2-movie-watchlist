import React, { useState } from "react";

function MovieForm({ onAddMovie }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");
  const [rating, setRating] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !rating || !year) {
      alert("Please fill in all fields!");
      return;
    }

    onAddMovie({
      title: title.trim(),
      genre,
      rating: Number(rating),
      year: Number(year),
    });

    setTitle("");
    setGenre("Action");
    setRating("");
    setYear("");
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>✦ Add a New Movie</h2>

      <div className="form-group">
        <label>Movie Title</label>
        <input
          type="text"
          placeholder="Enter movie name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Genre</label>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option>Action</option>
            <option>Romance</option>
            <option>Comedy</option>
            <option>Thriller</option>
            <option>Sci-Fi</option>
            <option>Horror</option>
            <option>Drama</option>
            <option>Animation</option>
          </select>
        </div>

        <div className="form-group">
          <label>Rating (0-10)</label>
          <input
            type="number"
            min="0"
            max="10"
            step="0.1"
            placeholder="8.5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
        </div>
      </div>

      <div className="form-group">
        <label>Release Year</label>
        <input
          type="number"
          min="1888"
          max={new Date().getFullYear()}
          placeholder="2024"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </div>

      <button type="submit" className="add-movie-btn">
        + Add to Collection
      </button>
    </form>
  );
}

export default MovieForm;