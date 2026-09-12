import "./Seat.scss";

const Seat = ({ seat, onClick }) => {

  let className = "seat";

  if (seat.booked) className += " booked";
  else if (seat.selected) className += " selected";
  else className += " available";

  return (
    <div
      className={className}
      onClick={() => !seat.booked && onClick(seat.id)}
    >
      {seat.number}
    </div>
  );
};

export default Seat;