// AddMovie.js
import React, { useState } from "react";
import "./AddMovie.css";

function AddMovie({ onAddMovie }) {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewMovie({ ...newMovie, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      newMovie.title &&
      newMovie.description &&
      newMovie.posterURL &&
      newMovie.rating
    ) {
      onAddMovie({
        ...newMovie,
        rating: Number(newMovie.rating),
      });
      setNewMovie({ title: "", description: "", posterURL: "", rating: "" }); // Reset form
    }
  };

  return (
    <div className="add-movie-container">
      <h3>Add a New Movie</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newMovie.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={newMovie.description}
          onChange={handleChange}
        />
        <input
          type="text"
          name="posterURL"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={handleChange}
        />
        <input
          type="number"
          name="rating"
          placeholder="Rating (1-5)"
          value={newMovie.rating}
          onChange={handleChange}
          min="1"
          max="5"
        />
        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
}

export default AddMovie;
