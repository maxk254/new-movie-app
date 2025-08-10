// MovieCard.js
import React from "react";
import { Link } from "react-router-dom"; // Import Link
import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <img src={movie.posterURL} alt={movie.title} className="movie-poster" />
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p className="movie-description">{movie.description}</p>
          <p className="movie-rating">Rating: {movie.rating} / 5</p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;