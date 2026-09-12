import "./Cast.scss";
import { IMAGE_BASE_URL } from "../../Services/api";

const Cast = ({ cast }) => {
  return (
    <div className="cast-section">

      <h2>Top Cast</h2>

      <div className="cast-container">

        {cast.map((actor) => (

          <div className="cast-card" key={actor.id}>

            <img
              src={
                actor.profile_path
                  ? `${IMAGE_BASE_URL}${actor.profile_path}`
                  : "https://via.placeholder.com/200x300?text=No+Image"
              }
              alt={actor.name}
            />

            <h4>{actor.name}</h4>

            <p>{actor.character}</p>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Cast;