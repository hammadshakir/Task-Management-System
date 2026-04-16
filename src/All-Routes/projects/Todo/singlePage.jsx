import { useContext, useState } from "react";
import { TaskContext } from "../../../context/TaskContext";
import { useParams } from "react-router-dom";
import "./singlePage.css";

export default function SinglePage() {
  const { tasks } = useContext(TaskContext);
  const { id } = useParams();

  const [task] = useState(tasks.find((u) => u.id == id));

  if (!task) {
    return <h2 style={{ textAlign: "center" }}>Task not found</h2>;
  }

  return (
    <div className="blog-container">
      <div className="blog-card">
        
        <h1 className="blog-title">{task.task}</h1>

        <div className="blog-meta">
          <span><i className="fa-regular fa-calendar"></i>{new Date(task.time).toLocaleDateString("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
})}</span>
          <span className={`status ${task.state}`}>
            {task.state}
          </span>
        </div>

        <hr />

        
        <div className="blog-content">
          <p>{task.description || "No description available..."}</p>
        </div>

       

      </div>
    </div>
  );
}