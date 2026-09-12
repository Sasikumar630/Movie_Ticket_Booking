import "./MovieCard.scss";
import { IMAGE_BASE_URL } from "../../Services/api";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="movie-card">

      <img
        src={`${IMAGE_BASE_URL}${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="movie-details">

        <h3>{movie.title}</h3>

        <p>⭐ {movie.vote_average.toFixed(1)}</p>

        <button onClick={handleClick}>
          Book Now
        </button>

      </div>

    </div>
  );
};

export default MovieCard;