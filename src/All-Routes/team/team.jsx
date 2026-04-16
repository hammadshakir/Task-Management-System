import "./team.css";
import Navbar from "../../navbar/navbar";
import User from "../../sidebar/user";
export default function TeamRoute() {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  return (
    <>

    <div className="team-page">
      <h1 className="team-title">Team Members</h1>

      <div className="team-list">
        {users.map((u) => (
          <User key={u.id}  name={u.name} email={u.email} />
          
        ))}
            
             </div>
    </div>
  </>
  );
}
