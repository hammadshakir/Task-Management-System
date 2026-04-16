import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./All-Routes/dashboard/dashboard";
import Project from "./All-Routes/projects/project";
import Sidebar from "./sidebar/sidebar";
import "./App.css";
import Setting from "./All-Routes/setting/setting";
import TeamRoute from "./All-Routes/team/team";
import Analytics from "./All-Routes/analytics/analytics";
import Calendar from "./All-Routes/calendar/calendar";
import Todo from "./All-Routes/projects/Todo/todo";
import Table from "./TaskTable/table";
import Delete from "./All-Routes/projects/Todo/delete";
import AssignUser from "./All-Routes/projects/Todo/assignUser";
import EditTask from "./All-Routes/projects/Todo/edit";
import Login from "./Auth/Login";
import Signup from "./Auth/Signup";
import { useContext } from "react";
import { AuthContext } from "./context/Authentication";
import ProtectedRoute from "./ProtectRoutes";
import SinglePage from "./All-Routes/projects/Todo/singlePage";
import HelpRoute from "./All-Routes/help/help";


function App() {

const {user} = useContext(AuthContext)

  return (
    <BrowserRouter>
      <div className="app-layout">
        {
          user && <Sidebar />
        }

        <div className="content">
          <Routes>
            <Route path="/" element={<Signup />}/>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard  /></ProtectedRoute>} />
            <Route path="/projects" element={<ProtectedRoute><Project  /></ProtectedRoute>} />
            <Route path="/calendar" element={<ProtectedRoute><Calendar /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/team" element={<ProtectedRoute><TeamRoute /></ProtectedRoute>} />
            <Route path="/setting" element={<ProtectedRoute><Setting /></ProtectedRoute>} />
            <Route path="/help" element={<ProtectedRoute><HelpRoute/></ProtectedRoute>}/>
            <Route path="/addTask" element={<Todo />}/>
            <Route path="/table" element={<Table />}/>
            <Route path= "/task/:id" element={<Delete/>}/>
            <Route path="/assign" element={<AssignUser/>}/>
            <Route path="/task/:id/edit" element={<EditTask/>}/>
            <Route path="/task/:id/see" element={<SinglePage/>}/>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
