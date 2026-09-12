import "./Payment.scss";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { IMAGE_BASE_URL } from "../../Services/api";

const Payment = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [method, setMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);

  const [upi, setUpi] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePayment = () => {

    if (method === "UPI" && upi.trim() === "") {
      alert("Please enter your UPI ID");
      return;
    }

    if (
      method === "Card" &&
      (
        cardNumber === "" ||
        cardHolder === "" ||
        expiry === "" ||
        cvv === ""
      )
    ) {
      alert("Please fill all card details");
      return;
    }

    setLoading(true);

    setTimeout(() => {

      navigate("/ticket", {
        state: {
          ...state,
          bookingId:
            "BMS" +
            Math.floor(100000 + Math.random() * 900000),
        },
      });

    }, 2000);

  };

  return (

    <div className="payment-page">

      <h1>Secure Payments</h1>

      <div className="payment-card">

        <div className="movie-header">

          <img
            src={`${IMAGE_BASE_URL}${state.poster}`}
            alt={state.title}
          />

          <div>

            <h2>{state.title}</h2>

            <p>{state.theatre}</p>

            <p>{state.date}</p>

            <p>{state.timing}</p>

            <p>
              Seats :
              {" "}
              {state.seats.map(seat => seat.id).join(", ")}
            </p>

          </div>

        </div>

        <hr />

        <h2>
          Total Amount
        </h2>

        <h1 className="amount">
          ₹{state.grandTotal}
        </h1>

        <div className="methods">

          <label>
            <input
              type="radio"
              checked={method === "UPI"}
              onChange={() => setMethod("UPI")}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              checked={method === "Card"}
              onChange={() => setMethod("Card")}
            />
            Card
          </label>

          <label>
            <input
              type="radio"
              checked={method === "NetBanking"}
              onChange={() => setMethod("NetBanking")}
            />
            Net Banking
          </label>

          <label>
            <input
              type="radio"
              checked={method === "Wallet"}
              onChange={() => setMethod("Wallet")}
            />
            Wallet
          </label>

        </div>

        {method === "UPI" && (

          <input
            value={upi}
            onChange={(e) => setUpi(e.target.value)}
            placeholder="Enter UPI ID"
          />

        )}

        {method === "Card" && (

          <>

            <input
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="Card Number"
            />

            <input
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              placeholder="Card Holder Name"
            />

            <div className="row">

              <input
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                placeholder="MM/YY"
              />

              <input
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                placeholder="CVV"
              />

            </div>

          </>

        )}

        {method === "NetBanking" && (

          <select>

            <option>SBI</option>
            <option>HDFC</option>
            <option>ICICI</option>
            <option>Axis</option>

          </select>

        )}

        {method === "Wallet" && (

          <select>

            <option>PhonePe</option>
            <option>Google Pay</option>
            <option>Paytm</option>

          </select>

        )}

        <button
          disabled={loading}
          onClick={handlePayment}
        >

          {
            loading
              ? "Processing Payment..."
              : `Pay ₹${state.grandTotal}`
          }

        </button>

      </div>

    </div>

  );

};

export default Payment;