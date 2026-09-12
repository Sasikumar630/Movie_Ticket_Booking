import "./Navbar.scss";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">

      <h2>🍿 BookMyScreen</h2>

      <input
        type="text"
        placeholder="Search movies..."
      />

      <ul>

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

        <li>
          <Link to="/register">Register</Link>
        </li>

      </ul>

    </nav>
  );
};

export default Navbar;