import { useNavigate } from "react-router-dom";

export default function TableData({ sr, id,task, date, status,assignTo,userList }) {
    const navigate = useNavigate()
const user = userList.find((u)=>(
u.id == assignTo
))

  return (
    <>
      <tr>
        <td id="no">{sr}</td>
        <td>
          <strong>{task}</strong>
        </td>
        <td id="time">
          {new Date(date).toLocaleString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </td>
        <td>
          <strong>
            <div id="status">{status}</div>
          </strong>
        </td>
        <td>{user ? user.name : "UnAssigned"}</td>
        <td>
          <b><a onClick={()=>navigate(`/task/${id}/see`)}>see more</a></b>
          </td>
        <td>
          <button onClick={()=>navigate(`/task/${id}`)}>
            <i  className="fa-solid fa-ellipsis"></i>
          </button>
 </td>
      </tr>
    </>
  );
}
