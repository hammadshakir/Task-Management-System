import "./user.css";
import Avatar from "@mui/material/Avatar";


export default function User({name,email}) {


  return (

    <>
    <tr className="user-row">

    
  <td>
    <div className="user-info">
      <Avatar
        alt="User Avatar"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzR0bIMZ71HVeR5zF4PihQaDvTQQk6bsVERw&s"
        className="avatar"
      />

      <div className="text-info">
        <span className="name">{name}</span>
        <span className="email">{email}</span>
      </div>
    </div>
  </td>
  </tr>
    </>
  );
}
