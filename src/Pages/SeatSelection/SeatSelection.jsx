import "./SeatSelection.scss";
import Seat from "../../Components/Seat/Seat";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const rows = [
  { row: "A", type: "VIP", price: 350 },
  { row: "B", type: "VIP", price: 350 },
  { row: "C", type: "Premium", price: 250 },
  { row: "D", type: "Premium", price: 250 },
  { row: "E", type: "Premium", price: 250 },
  { row: "F", type: "Regular", price: 180 },
  { row: "G", type: "Regular", price: 180 },
  { row: "H", type: "Regular", price: 180 },
  { row: "I", type: "Regular", price: 180 },
  { row: "J", type: "Regular", price: 180 },
];

const generateSeats = () => {
  let seats = [];

  rows.forEach(({ row, type, price }) => {
    for (let i = 1; i <= 10; i++) {
      seats.push({
        id: `${row}${i}`,
        row,
        number: i,
        type,
        price,
        booked: Math.random() < 0.18,
        selected: false,
      });
    }
  });

  return seats;
};

const SeatSelection = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [seats, setSeats] = useState(generateSeats());

  const handleSeatClick = (id) => {
    const selectedCount = seats.filter((seat) => seat.selected).length;

    setSeats((prevSeats) =>
      prevSeats.map((seat) => {
        if (seat.id !== id) return seat;

        if (!seat.selected && selectedCount >= 6) {
          alert("Maximum 6 seats allowed.");
          return seat;
        }

        return {
          ...seat,
          selected: !seat.selected,
        };
      })
    );
  };

  const selectedSeats = seats.filter((seat) => seat.selected);

  const totalPrice = selectedSeats.reduce(
    (total, seat) => total + seat.price,
    0
  );

  return (
    <div className="seat-page">
      <h1>Select Your Seats</h1>

      <div className="movie-details-top">

  <img
    src={`https://image.tmdb.org/t/p/w200${state?.poster}`}
    alt={state?.title}
  />

  <div className="movie-info">

    <h2>{state?.title}</h2>

    <p>⭐ {state?.rating?.toFixed(1)}</p>

    {/* <p>🌐 {state?.language?.toUpperCase()}</p> */}


    <p>📅 {state?.date}</p>

    <p>🕒 {state?.timing}</p>
    
    <p>🏢 {state?.theatre}</p>

    {/* <p>🎭 {state?.screen}</p> */}

  </div>

</div>

      <div className="screen-container">
        <div className="screen-light"></div>

        <div className="screen">
          SCREEN THIS WAY
        </div>
      </div>

      <div className="legend">

        <div className="legend-item">
          <div className="box available"></div>
          <span>Available</span>
        </div>

        <div className="legend-item">
          <div className="box selected"></div>
          <span>Selected</span>
        </div>

        <div className="legend-item">
          <div className="box booked"></div>
          <span>Booked</span>
        </div>

      </div>

      <div className="seat-layout">

  <h2 className="seat-category">
    👑 VIP - ₹350
  </h2>

  {rows
    .filter((r) => r.type === "VIP")
    .map(({ row }) => (
      <div className="seat-row" key={row}>

        <div className="row-name">{row}</div>

        <div className="seat-group">

          {seats
            .filter((seat) => seat.row === row)
            .map((seat, index) => (

              <div key={seat.id} className="seat-wrapper">

                {index === 5 && <div className="aisle"></div>}

                <Seat
                  seat={seat}
                  onClick={handleSeatClick}
                />

              </div>

            ))}

        </div>

      </div>
    ))}

  <h2 className="seat-category">
    ⭐ Premium - ₹250
  </h2>

  {rows
    .filter((r) => r.type === "Premium")
    .map(({ row }) => (
      <div className="seat-row" key={row}>

        <div className="row-name">{row}</div>

        <div className="seat-group">

          {seats
            .filter((seat) => seat.row === row)
            .map((seat, index) => (

              <div key={seat.id} className="seat-wrapper">

                {index === 5 && <div className="aisle"></div>}

                <Seat
                  seat={seat}
                  onClick={handleSeatClick}
                />

              </div>

            ))}

        </div>

      </div>
    ))}

  <h2 className="seat-category">
    🎟 Regular - ₹180
  </h2>

  {rows
    .filter((r) => r.type === "Regular")
    .map(({ row }) => (
      <div className="seat-row" key={row}>

        <div className="row-name">{row}</div>

        <div className="seat-group">

          {seats
            .filter((seat) => seat.row === row)
            .map((seat, index) => (

              <div key={seat.id} className="seat-wrapper">

                {index === 5 && <div className="aisle"></div>}

                <Seat
                  seat={seat}
                  onClick={handleSeatClick}
                />

              </div>

            ))}

        </div>

      </div>
    ))}

</div>

      <div className="summary">

        <h2>Booking Summary</h2>

       <p>
<strong>Seats :</strong>{" "}
{selectedSeats.length === 0
  ? "None"
  : selectedSeats.map((seat) => seat.id).join(", ")}
</p>

<p>
<strong>Seat Type :</strong>{" "}
{selectedSeats.length > 0
  ? selectedSeats[0].type
  : "-"}
</p>

        <p>
          <strong>Tickets :</strong> {selectedSeats.length}
        </p>

        <h2>Total : ₹{totalPrice}</h2>

        <button
          disabled={selectedSeats.length === 0}
          onClick={() =>
            navigate("/booking-summary", {
  state: {
    ...state,

    seats: selectedSeats,

    seatType:
      selectedSeats.length > 0
        ? selectedSeats[0].type
        : "",

    total: totalPrice,
  },
})
          }
        >
          Continue
        </button>

      </div>

    </div>
  );
};

export default SeatSelection;