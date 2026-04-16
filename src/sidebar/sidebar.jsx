import { useContext } from "react";
import "./sidebar.css";
import SideOption from "./sidebarOption";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/Authentication";

export default function Sidebar() {
  const navigate = useNavigate();

  const { logout, user } = useContext(AuthContext);

  function logoutFunc() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <div className="main-sidebar">
        <div>
          <div className="logo">
            <img
              width="38"
              height="38"
              src="https://img.icons8.com/deco-glyph/96/FD7E14/task.png"
              alt="task"
            />{" "}
            <h1>.TaskIO</h1>
          </div>
          <ul className="list">
            <li>
              <NavLink to="/dashboard" className="link">
                <SideOption
                  icon={<i className="fa-solid fa-cubes"></i>}
                  name={"Dashboard"}
                />
              </NavLink>
            </li>
            {!user || (
              <li>
                <NavLink to="/projects" className="link">
                  <SideOption
                    icon={<i className="fa-solid fa-tasks"></i>}
                    name={"Projects"}
                  />
                </NavLink>
              </li>
            )}
            {!user || (
              <li>
                <NavLink to="/calendar" className="link">
                  <SideOption
                    icon={<i className="fa-solid fa-calendar"></i>}
                    name={"Calendar"}
                  />
                </NavLink>
              </li>
            )}
            {!user || (
              <li>
                <NavLink to="/analytics" className="link">
                  <SideOption
                    icon={<i className="fa-solid fa-chart-bar"></i>}
                    name={"Analytics"}
                  />
                </NavLink>
              </li>
            )}
            {!user || (
              <li>
                <NavLink to="/team" className="link">
                  <SideOption
                    icon={<i className="fa-solid fa-users"></i>}
                    name={"Team"}
                  />
                </NavLink>
              </li>
            )}
            {!user || (
              <li>
                <NavLink to="/setting" className="link">
                  <SideOption
                    icon={<i className="fa-solid fa-cog"></i>}
                    name={"Settings"}
                  />
                </NavLink>
              </li>
            )}
            {!user || (
              <li>
                <NavLink to="/help" className="link">
                  <SideOption
                    icon={<i className="fa-solid fa-question-circle"></i>}
                    name={"Help"}
                  />
                </NavLink>
              </li>
            )}
          </ul>
        </div>
        <div>
          {!user || (
            <button className="logout" onClick={logoutFunc}>
              <i class="fa-solid fa-arrow-right-from-bracket"></i> &nbsp;
              Logout
            </button>
          )}
        </div>
      </div>
    </>
  );
}
