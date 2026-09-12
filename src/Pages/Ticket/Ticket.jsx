import "./Ticket.scss";
import { useLocation, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";

const Ticket = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="ticket-page">

      <h1 className="success">
        ✅ Payment Successful
      </h1>

      <div className="ticket-card">

        <div className="ticket-header">
          <h2>🎟 Movie Ticket</h2>
        </div>

        <div className="ticket-body">

          <p>
            <strong>Booking ID :</strong>
            {state.bookingId}
          </p>

          <p>
            <strong>Movie ID :</strong>
            {state.movieId}
          </p>

          <p>
            <strong>Theatre :</strong>
            {state.theatre}
          </p>

          <p>
            <strong>Show Time :</strong>
            {state.timing}
          </p>

          <p>
            <strong>Seats :</strong>
            {state.seats.map((seat) => seat.id).join(", ")}
          </p>

          <p>
            <strong>Total Paid :</strong>
            ₹{state.grandTotal}
          </p>

          <div className="qr">
            <QRCode
              value={JSON.stringify(state)}
              size={140}
            />
          </div>

        </div>

      </div>

      <button
        className="home-btn"
        onClick={() => navigate("/")}
      >
        Back To Home
      </button>

    </div>
  );
};

export default Ticket;