import "./login.css";
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/Authentication";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useContext(AuthContext);

  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");

  function HandleFunc() {
    const userData = {
      name,
      email,
      password,
    };
    if (!name || !email || !password) {
      alert("Please Enter all Fields");
      return;
    } else {
      console.log(userData);
      signup(userData);
      navigate("/dashboard");
    }
  }


  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Sign Up</h2>

        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="bothBtn">
          <button className="login-btn" onClick={HandleFunc}>
            Sign up
          </button>
          <button className="login-btn2" onClick={() => navigate("/login")}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
