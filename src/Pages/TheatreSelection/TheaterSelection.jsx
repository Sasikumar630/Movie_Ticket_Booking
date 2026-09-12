import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import "./TheaterSelection.scss"
import { useState } from "react";

import { useNavigate, useParams, useLocation } from "react-router-dom";

const TheatreSelection = () => {

  const navigate = useNavigate();

  const { id } = useParams();
  const { state } = useLocation();

  const dates = [
  "Today",
  "Tomorrow",
  "Nextday",
];

const [selectedDate, setSelectedDate] = useState("Today");

  const theatres = [
    {
      id: 1,
      name: "PVR Cinemas",
      location: "Bangalore",
      timings: ["10:00 AM", "1:30 PM", "5:00 PM", "9:00 PM"],
    },
    {
      id: 2,
      name: "INOX",
      location: "Hyderabad",
      timings: ["11:00 AM", "2:00 PM", "6:00 PM", "10:00 PM"],
    },
    {
      id: 3,
      name: "Cinepolis",
      location: "Tirupati",
      timings: ["9:30 AM", "12:30 PM", "4:30 PM", "8:30 PM"],
    },
  ];

  return (
    <>
      <Navbar />

      <div className="theatre-page">

        <h1>Select Theatre & Showtime</h1>

        <div className="movie-preview">

  <img
    src={`https://image.tmdb.org/t/p/w200${state.poster}`}
    alt={state.title}
  />

  <div>

    <h2>{state.title}</h2>

    <p>⭐ {state.rating.toFixed(1)}</p>

    <p>Language : {state.language.toUpperCase()}</p>

    <p>Release : {state.releaseDate}</p>

  </div>

</div>

        <div className="dates">

          {dates.map((date) => (

         <button
           key={date}
           className={selectedDate === date ? "active-date" : ""}
           onClick={() => setSelectedDate(date)}
              >
            {date}
          </button>

  ))}

</div>

        {theatres.map((theatre) => (

          <div className="theatre-card" key={theatre.id}>

            <div className="theatre-info">

              <h2>{theatre.name}</h2>

              <p>{theatre.location}</p>

            </div>

            <div className="timings">

              {theatre.timings.map((time, index) => (

                <button
                  key={index}
                  onClick={() =>
                   navigate("/seats", {
  state: {

    ...state,

    movieId: id,

    theatre: theatre.name,

    timing: time,

    date: selectedDate,

    screen: "Screen 1",

  },
})
                  }
                >
                  {time}
                </button>

              ))}

            </div>

          </div>

        ))}

      </div>

      <Footer />

    </>
  );
};

export default TheatreSelection;