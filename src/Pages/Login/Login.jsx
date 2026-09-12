import "./Login.scss";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

const Login = () => {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (email === "" || password === "") {

      alert("Please fill all fields");

      return;

    }

    const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!registeredUser) {

      alert("Please Register First");

      return;

    }

    if (
      email === registeredUser.email &&
      password === registeredUser.password
    ) {

      login(registeredUser);

      navigate("/");

    } else {

      alert("Invalid Email or Password");

    }

  };

  return (

    <div className="login-page">

      <form
        className="login-card"
        onSubmit={handleSubmit}
      >
      <h1>BookMyScreen </h1>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button>

          Login

        </button>

        <p>

          Don't have an account?

          <Link to="/register">
           Register
          </Link>

        </p>

      </form>

    </div>

  );

};

export default Login;