import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Get all movies
export const getMovies = () => API.get("/movies");

// Add new movie
export const addMovie = (movie) => API.post("/movies", movie);

export default API;