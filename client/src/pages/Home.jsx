import AddMovie from "../components/AddMovie";
import { useEffect, useState } from "react";
import { getMovies } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    const res = await getMovies();
    setMovies(res.data);
  };

  return (
    <div className="container">
      <h1 className="title">🎬 CineVerse</h1>
      <AddMovie />
      <p className="subtitle">Movies List</p>

      {movies.map((movie) => (
        <div className="movie-card" key={movie._id}>
            <img
  src={movie.poster}
  alt={movie.title}
  className="movie-image"
/>
          <h2 className="movie-title">{movie.title}</h2>
          <p className="movie-genre">{movie.genre}</p>
          <p className="rating">⭐ {movie.rating}</p>
          <p>{movie.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;