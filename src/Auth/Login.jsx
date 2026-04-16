import { useNavigate } from "react-router-dom";
import "./login.css";
import { useContext, useState } from "react";
import { AuthContext } from "../context/Authentication";

export default function Login() {
const {login} = useContext(AuthContext)


  const navigate = useNavigate();

  let [email, setEmail] = useState("");
  let [password, setpassword] = useState("");

  function handleFunc() {
    const success = login(email, password);

    if (success) {
      navigate("/dashboard");
    } else {
      alert("Invalid email or password");
    }
  }

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setpassword(e.target.value)}
        />

        <div className="bothBtn">
          <button className="login-btn" onClick={handleFunc}>
          Login
        </button>
        <button className="login-btn2" onClick={()=>navigate("/signup")}>Sign up</button>
        </div>
      </div>
    </div>
  );
}
