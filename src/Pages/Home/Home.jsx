import { useEffect, useState } from "react";

import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import MovieCard from "../../Components/MovieCard/MovieCard";

import { getPopularMovies } from "../../Services/api";

import "./Home.scss";

const Home = () => {

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {

    try {

      const response = await getPopularMovies();

      setMovies(response.data.results);

    } catch (error) {
      console.log(error);
    }

  };

  return (
    <>

      <Navbar />

      <div className="home">

        <h1>Popular Movies</h1>

        <div className="movies-container">

          {
            movies.map((movie)=>(
              <MovieCard
                key={movie.id}
                movie={movie}
              />
            ))
          }

        </div>

      </div>

      <Footer />

    </>
  );
};

export default Home;