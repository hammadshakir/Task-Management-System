import './todo.css';
import { useState, useContext } from "react";
import { TaskContext } from "../../../context/TaskContext";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import AssignUser from "./assignUser";

export default function Todo() {
  const { tasks,addTask } = useContext(TaskContext);

  const navigate = useNavigate();
  let [task, setTask] = useState({
    task: "",
    id: "",
    time: Date.now(),
    description:"Hello",
    state: "pending",
    assignedTo:""
  });

  function AddingTask(e) {
    setTask({
      ...task,
      task: e.target.value,
      id: uuidv4(),
    });
  }
  function AddDescription(e) {
    setTask({
      ...task,
      description:e.target.value,
    })
  }

  function handle() {
    console.log(task);
    addTask(task);
    setTask({
      task: "",
      time: Date.now(),
      description:'',
      state: "Pending",
      id: 0,
    });
    navigate("/projects");
  }

  // -------------------------------------------------

  return (
    <>
    <div className="project-container">
  <div className="project-card">
    <h2>Add Project</h2>

    <input
      type="text"
      placeholder="Add Task Here..."
      value={task.task}
      onChange={AddingTask}
      className="project-input"
    />

    <textarea rows={10} cols={30} onChange={AddDescription}></textarea>

    <AssignUser
      value={task.assignedTo}
      onChange={(val) => {
        setTask({ ...task, assignedTo: val });
      }}
    />

    <button onClick={handle} className="project-btn">
      Add Task
    </button>
  </div>
</div>
    </>
  );
}
