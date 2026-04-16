import { useNavigate } from "react-router-dom";
import "./table.css";
import TableData from "./tableData";
import { useContext, useState, useEffect } from "react";
import { TaskContext } from "../context/TaskContext";
import { v4 as uuidv4 } from "uuid";

export default function Table() {
  const [search, setSearch] = useState("");

  const { tasks } = useContext(TaskContext);

  const navigate = useNavigate();

  // API wala function

  let [user, setUser] = useState([]);
  useEffect(() => {
    async function fetchUsers() {
      const res = await fetch("./user.json");
      const data = await res.json();
      setUser(data.users);
    }
    fetchUsers();
  }, []);

  const filteredTasks = tasks.filter((item) =>
    item.task.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <div className="table">
        <div className="table-nav">
          <h3>Tasks</h3>

          <div className="search-inp">
            <input
              type="search"
              placeholder="Search..."
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            />
            <button onClick={console.log(search)}>
              <i className="fa-solid fa-search"></i>
            </button>
          </div>

          <button id="Add-task" onClick={() => navigate("/addTask")}>
            <i className="fa-solid fa-plus"></i>
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Task List</th>
              <th>Start Date</th>
              <th>Status</th>
              <th>Assign to</th>
              <th>More</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {
              filteredTasks.length > 0 ? (
                filteredTasks.map((item, index) => (
                  <TableData
                    key={index}
                    id={item.id}
                    sr={index + 1}
                    task={item.task}
                    status={item.state}
                    date={item.time}
                    assignTo={item.assignedTo}
                    userList={user}
                  />
                ))
              ) : search && (
                <tr>
                  <td colSpan="6">No Task Found</td>
                </tr>
              )
            }
          </tbody>
        </table>
      </div>
    </>
  );
}
