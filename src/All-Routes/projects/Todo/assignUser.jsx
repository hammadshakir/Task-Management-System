import { useState, useEffect, useContext } from "react";
import { TaskContext } from "../../../context/TaskContext";

export default function AssignUser({value,onChange}) {



  let [user, setUser] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      const res = await fetch("./user.json");
      const data = await res.json();
      setUser(data.users);
    }
    fetchUsers();
  }, []);

  return (
    <>
      <p>Assign To</p>
      <select
      value={value || ""}
        onChange={(e) => 
          onChange(e.target.value)
        }
      >
        <option>Select User</option>
        {user?.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>
    </>
  );
}
