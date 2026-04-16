import { useContext, useState } from "react";
import "./editTask.css";
import { TaskContext } from "../../../context/TaskContext";
import { useNavigate, useParams } from "react-router-dom";

export default function EditTask() {
  const navigate = useNavigate();
  const { tasks, setTasks } = useContext(TaskContext);
  
  const { id } = useParams();

  // -------------------------- task wala
  let [task, setTask] = useState(tasks.find((u) => u.id == id)?.task);
  let [status,setStatus] = useState(tasks.find((u)=>u.id == id)?.state)

  function handleInp(e) {
    setTask(e.target.value);
  }

  function submitFunc(e) {
    e.preventDefault();
    const updateTask = tasks.map((u) =>
    u.id == id ? { ...u, task: task, state:status } : u,
    );

    setTasks(updateTask);
    navigate(`/task/${id}`);
  }

  return (
    <div className="edit-container">
      <div className="edit-card">
        <h2>Edit Task</h2>

        <form className="edit-form" onSubmit={submitFunc}>
          <div className="form-group">
            <label>Task</label>
            <input
              type="text"
              onChange={handleInp}
              placeholder="Enter task"
              value={task}
            />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select value={status}
            onChange={(e)=>setStatus(e.target.value)}
            >
              <option value="">Select status</option>
              <option value="pending">Pending</option>
              <option value="inprogress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <button type="submit" className="btn" >
            Update Task
          </button>
        </form>
      </div>
    </div>
  );
}
