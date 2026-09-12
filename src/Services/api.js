import axios from "axios";

const API_KEY = "3b57a31f6eb85fe316c06be28fef672f"; // Replace with your TMDB API key

export const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

export const getPopularMovies = () => {
  return api.get(`/movie/popular?api_key=${API_KEY}`);
};

export const getMovieDetails = (id) => {
  return api.get(`/movie/${id}?api_key=${API_KEY}`);
};

// Movie Cast
export const getMovieCredits = (id) => {
  return api.get(`/movie/${id}/credits?api_key=${API_KEY}`);
};

// Movie Trailer
export const getMovieVideos = (id) => {
  return api.get(`/movie/${id}/videos?api_key=${API_KEY}`);
};