import "./BookingSummary.scss";
import { useLocation, useNavigate } from "react-router-dom";
import { IMAGE_BASE_URL } from "../../Services/api";

const BookingSummary = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const fee = 75;
  const gst = Math.round(state.total * 0.012);
  const grandTotal = state.total + fee + gst;

  return (
    <div className="summary-page">

      <h1 className="page-title">
        Booking Summary
      </h1>

      <div className="summary-card">

        {/* Movie Details */}

        <div className="movie-section">

          <img
            src={`${IMAGE_BASE_URL}${state.poster}`}
            alt={state.title}
          />

          <div className="movie-info">

            <h2>{state.title}</h2>

            {/* <p>⭐ {state.rating.toFixed(1)}</p>

            <p>🌐 {state.language.toUpperCase()}</p>

            <p>📅 Release : {state.releaseDate}</p> */}

          </div>

        </div>

        <hr />

        {/* Booking Details */}

        <div className="summary-row">
          <span>🏢 Theatre</span>
          <strong>{state.theatre}</strong>
        </div>

        <div className="summary-row">
          <span>📅 Date</span>
          <strong>{state.date}</strong>
        </div>

        <div className="summary-row">
          <span>🕒 Show Time</span>
          <strong>{state.timing}</strong>
        </div>

        {/* <div className="summary-row">
          <span>🎭 Screen</span>
          <strong>{state.screen}</strong>
        </div> */}

        <div className="summary-row">
          <span>💺 Seats</span>
          <strong>
            {state.seats.map((seat) => seat.id).join(", ")}
          </strong>
        </div>

        {/* <div className="summary-row">
          <span>💎 Seat Type</span>
          <strong>{state.seatType}</strong>
        </div> */}

        <div className="summary-row">
          <span>🎟 Tickets</span>
          <strong>{state.seats.length}</strong>
        </div>

        <hr />

        {/* Payment */}

        <div className="summary-row">
          <span>Ticket Amount</span>
          <strong>₹{state.total}</strong>
        </div>

        <div className="summary-row">
          <span>Convenience Fee</span>
          <strong>₹{fee}</strong>
        </div>

        <div className="summary-row">
          <span>GST</span>
          <strong>₹{gst}</strong>
        </div>

        <hr />
                <h3>Grand Total</h3>
        <div className="summary-row total">
          
          <strong>₹{grandTotal}</strong>
        </div>

        <button
          onClick={() =>
            navigate("/payment", {
              state: {
                ...state,
                grandTotal,
              },
            })
          }
        >
          Proceed To Payment
        </button>

      </div>

    </div>
  );
};

export default BookingSummary;