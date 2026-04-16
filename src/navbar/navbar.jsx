import { useNavigate } from "react-router-dom";
import User from "../sidebar/user";
import Input from "./input";
import "./navbar.css";
import { useContext } from "react";
import { AuthContext } from "../context/Authentication";

export default function Navbar() {
  const { user } = useContext(AuthContext);

  const navigate = useNavigate();
  return (
    <>
      <div className="navbar">
        <Input />

        {user ? (
          <User name={user.name} email={user.email} />
        ) : (
          <button className="signup" onClick={() => navigate("/signup")}>
            Sign up
          </button>
        )}
      </div>
    </>
  );
}
