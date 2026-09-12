import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import Navbar from "../../Components/Navbar/Navbar";
import Cast from "../../Components/Cast/Cast";
import Trailer from "../../Components/Trailer/Trailer";
import Footer from "../../Components/Footer/Footer";



import {
  getMovieDetails,
  IMAGE_BASE_URL,
  getMovieCredits,
  getMovieVideos
} from "../../Services/api";

import "./MovieDetails.scss";

const MovieDetails = () => {

  const navigate = useNavigate ();

  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  const [cast,setCast]=useState([]);

  const [video,setVideo]=useState(null);

  useEffect(() => {

    fetchMovie();
    
    fetchCast();

    fetchTrailer();

  }, []);

  const fetchCast=async()=>{

   const response=await getMovieCredits(id);

   setCast(response.data.cast.slice(0,6));

};

  const fetchTrailer=async()=>{

   const response=await getMovieVideos(id);

   const trailer=response.data.results.find(

   (video)=>video.type==="Trailer"

);

setVideo(trailer);

};

  const fetchMovie = async () => {

    try {

      const response = await getMovieDetails(id);

      setMovie(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  if (!movie) {

    return <h1>Loading...</h1>;

  }

   

  return (
    <>

      <Navbar />

      <div
        className="details-banner"
        style={{
          backgroundImage: `url(${IMAGE_BASE_URL}${movie.backdrop_path})`,
        }}
      >

        <div className="overlay">

          <div className="movie-container">

            <img
              src={`${IMAGE_BASE_URL}${movie.poster_path}`}
              alt={movie.title}
            />

            <div className="movie-info">

              <h1>{movie.title}</h1>

              <p>⭐ {movie.vote_average.toFixed(1)}</p>

              <p>
                Release :
                {movie.release_date}
              </p>

              <p>
                Runtime :
                {movie.runtime} Minutes
              </p>

              <div className="genres">

                {
                  movie.genres.map((genre) => (
                    <span key={genre.id}>
                      {genre.name}
                    </span>
                  ))
                }

              </div>

              <h3>Overview</h3>

              <p>{movie.overview}</p>

              

             <button
  onClick={() =>
    navigate(`/theatre/${id}`, {
      state: {
        movieId: movie.id,
        title: movie.title,
        poster: movie.poster_path,
        backdrop: movie.backdrop_path,
        rating: movie.vote_average,
        language: movie.original_language,
        releaseDate: movie.release_date,
        genres: movie.genres,
      },
    })
  }
>
  Book Tickets
</button>

            </div>

          </div>

        </div>

      </div>

         <Trailer video={video}/>

         <Cast cast={cast}/>

      <Footer />

    </>
  );
};

export default MovieDetails;