import "./dashboard.css";
import Navbar from "../../navbar/navbar";
import Main from "../../main/main";
import TaskChart from "../../chart/chart";
import ProjectProgress from "../../chart/donut";
import Table_Team from "../../TaskTable/Table-Team";
import { AuthContext } from "../../context/Authentication";
import { useContext } from "react";

export default function Dashboard() {
  const {user} = useContext(AuthContext)
  return (
    <>
      <Navbar />
      <Main />
      <div className="charts">
        <TaskChart  />
        <ProjectProgress />
      </div>
      {
        !user || (<Table_Team  />)
      }
    </>
  );
}
