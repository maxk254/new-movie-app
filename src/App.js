// App.js
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";
import MovieDescription from "./MovieDescription"; // Import the new component
import "./App.css";
const initialMovies = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    posterURL:
      "https://images.unsplash.com/photo-1577720643144-20587a48755c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8VGhlJTIwU2hhd3NoYW5rJTIwUmVkZW1wdGlvbnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 5,
    trailerLink: "https://www.youtube.com/embed/PLl99Dts6bM",
    // added trailer link to the movies
  },
  {
    id: 2,
    title: "The Godfather",
    description:
      "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    posterURL:
      "https://plus.unsplash.com/premium_photo-1682125712438-7f60bdc9c5f1?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VGhlJTIwR29kZmF0aGVyfGVufDB8fDB8fHww",
    rating: 5,
    trailerLink: "https://www.youtube.com/embed/PLl99Dts6bM",
  },
  {
    id: 3,
    title: "The Dark Knight",
    description:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterURL:
      "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg",
    rating: 4,
    trailerLink: "https://www.youtube.com/embed/EXe-hO8J26Y",
  
  },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filter, setFilter] = useState({ title: "", rating: 0 });

  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: movies.length + 1 }]);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const filteredMovies = movies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(filter.title.toLowerCase()) &&
      movie.rating >= filter.rating
    );
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="App">
              <h1>My Favorite Movies</h1>
              <Filter onFilterChange={handleFilterChange} />
              <AddMovie onAddMovie={addMovie} />
              <MovieList movies={filteredMovies} />
            </div>
          }
        />
        <Route
          path="/movie/:id"
          element={<MovieDescription movies={movies} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
