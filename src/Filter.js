// Filter.js
import React, { useState, useEffect } from "react";
import "./Filter.css";

function Filter({ onFilterChange }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(0);

  useEffect(() => {
    onFilterChange({ title, rating });
  }, [title, rating, onFilterChange]);

  return (
    <div className="filter-container">
      <input
        type="text"
        placeholder="Filter by title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Filter by rating..."
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        min="0"
        max="5"
      />
    </div>
  );
}

export default Filter;
