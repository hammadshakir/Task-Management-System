import { useContext } from "react";
import { AuthContext } from "../context/Authentication";
import "./team.css";
import User from "../sidebar/user";
export default function Team() {
  const { user } = useContext(AuthContext);
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
  return (
    <>
      <div className="team">
        <h3>Logged In User</h3>
        <table>
          <tbody>
            {currentUser && (
              <User name={currentUser.name} email={currentUser.email} />
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
