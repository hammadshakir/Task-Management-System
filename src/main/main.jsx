import { useContext } from "react";
import "./main.css"

import Cards from "./MainCards/main-Card";
import { TaskContext } from "../context/TaskContext";
import { AuthContext } from "../context/Authentication";



export default function Main() {
    const { tasks } = useContext(TaskContext);
    const {user} = useContext(AuthContext)

        const total = tasks.length
    
        const pending = tasks.filter((t)=>(
            t.state === "pending"
        )).length
    
        const completed = tasks.filter((t)=>(
            t.state === "completed"
        )).length
    
        const running = tasks.filter((t)=>(
            t.state === "inprogress"
        )).length
    

    return (
        <>
        <div className="all-card">


        <Cards projects={"Total Project"} value={total} percent={total/10} percentText={"increased from last month"}/>
        <Cards projects={"Ended Project"} value={completed} percent={total ? (completed / total) * 100 : 0} percentText={"increased from last month"}/>
        <Cards projects={"Running Project"} value={running} percent={total ? (running / total) * 100 : 0} percentText={"increased from last month"}/>
        <Cards projects={"Pending Project"} value={pending} percent={total ? (pending / total) * 100 : 0} percentText={"On discuss"}/>
        </div> 
        </>
    )
}