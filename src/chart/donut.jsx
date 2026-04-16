import "./chart-box.css";
import { PieChart, Pie, Cell } from "recharts";

const data = [
  { name: "Completed", value: 50 },
  { name: "Remaining", value: 50 },
];

const COLORS = ["#ff7a00", "#e0e0e0"];

export default function ProjectProgress() {
  return (
    <div className="chart-box1">
      <h3>Project Progress</h3>

      <PieChart width={200} height={200}>
        <Pie
          data={data}
          innerRadius={50}   // donut effect
          outerRadius={80}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
      </PieChart>

      <h2 style={{ textAlign: "center" }}>50%</h2>
    </div>
  );
}