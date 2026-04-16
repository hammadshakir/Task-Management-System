import { AuthContext } from "../../context/Authentication";
import { TaskContext } from "../../context/TaskContext";
import Navbar from "../../navbar/navbar";
import "./setting.css";
import { useContext, useState } from "react";

export default function SettingsRoute() {
const { user} = useContext(AuthContext)

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email ||"",
    password: user?.password ||"",
  });

  const handleChange = (e) => {
    setForm({ ...form,[e.target.name]:e.target.value });
  };

  const handleSave = () => {
    console.log("Saved Data:", form);
    alert("Settings Saved!");
  };

  return (
    <>
      <Navbar />

      <div className="settings-container">
        <div className="settings-card">
          <h2>Settings</h2>

          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              placeholder="Enter your name"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              value={form.password}
              name="password"
              placeholder="Enter new password"
              onChange={handleChange}
            />
          </div>

          <button className="save-btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
}