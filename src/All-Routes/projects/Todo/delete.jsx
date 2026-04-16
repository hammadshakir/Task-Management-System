import "./delete.css";
import { useContext } from "react";
import { TaskContext } from "../../../context/TaskContext";
import {useNavigate, useParams } from "react-router-dom";

export default function Delete() {
  const navigate = useNavigate()
  const { tasks,setTasks } = useContext(TaskContext);
  const { id } = useParams();

  function handleFunc() {
   const updateTask = tasks.filter((item)=>item.id !== id )
   setTasks(updateTask)
    navigate("/projects")

  }

  function EditTask() {

    navigate(`/task/${id}/edit`)
  }
  

  return (
    <div className="card">
      <h1 className="title">Task Information</h1>

      <p className="subtitle">Task : {tasks.find((item) => item.id === id)?.task}</p>

      <div className="btn-group">
        <button className="edit-btn" onClick={EditTask}>Edit</button>
        <button className="delete-btn" onClick={handleFunc}>Delete</button>
      </div>
    </div>
  );
}
