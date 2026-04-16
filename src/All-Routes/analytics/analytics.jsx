import TaskChart from "../../chart/chart";
import ProjectProgress from "../../chart/donut";
import Navbar from "../../navbar/navbar";

export default function Analytics(){
    
        let styles = {display:"flex",gap:"10px"}
return(
    
    <>
          <Navbar/>
    
  <div style={styles}>
    <TaskChart />
        <ProjectProgress/>
  </div>
    </>
)

}
