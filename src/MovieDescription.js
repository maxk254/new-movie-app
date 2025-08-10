import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./MovieDescription.css";

const MovieDescription = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    // Find the movie object whenever the 'movies' prop or 'id' param changes
    const foundMovie = movies.find((m) => m.id === Number(id));
    setMovie(foundMovie);
  }, [movies, id]); // Depend on 'movies' and 'id'

  if (!movie) {
    return <div>Movie not found!</div>;
  }

  return (
    <div className="movie-description-page">
      <button onClick={() => navigate("/")}>Go Back to Home</button>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <div className="trailer-container">
        <iframe
          width="560"
          height="315"
          src={movie.trailerLink}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default MovieDescription;
