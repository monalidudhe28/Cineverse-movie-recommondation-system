import { useState } from "react";
import { addMovie } from "../services/api";

function AddMovie() {
  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    releaseYear: "",
    poster: "",
    description: "",
    rating: "",
  });

  const handleChange = (e) => {
    setMovie({
      ...movie,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addMovie(movie);

      alert("🎉 Movie Recommended Successfully!");

      setMovie({
        title: "",
        genre: "",
        releaseYear: "",
        poster: "",
        description: "",
        rating: "",
      });

      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("❌ Failed to Add Movie");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>🎬 Recommend a Movie</h2>

      <input
        type="text"
        name="title"
        placeholder="Movie Title"
        value={movie.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="genre"
        placeholder="Genre"
        value={movie.genre}
        onChange={handleChange}
      />

      <input
        type="number"
        name="releaseYear"
        placeholder="Release Year"
        value={movie.releaseYear}
        onChange={handleChange}
      />

      <input
        type="text"
        name="poster"
        placeholder="Poster URL (Example: /images/movie.jpg)"
        value={movie.poster}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        value={movie.description}
        onChange={handleChange}
      />

      <input
        type="number"
        step="0.1"
        name="rating"
        placeholder="Rating (1-5)"
        value={movie.rating}
        onChange={handleChange}
      />

      <button type="submit">➕ Recommend Movie</button>
    </form>
  );
}

export default AddMovie;