import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", value: 10 },
  { name: "Feb", value: 20 },
  { name: "Mar", value: 15 },
  { name: "Apr", value: 25 },
  { name: "May", value: 18 },
  { name: "Jun", value: 30 },
  { name: "Jul", value: 22 },
  { name: "Aug", value: 35 },
  { name: "Sep", value: 20 },
  { name: "Oct", value: 25 },
  { name: "Nov", value: 30 },
    { name: "Dec", value: 33 },
];

export default function TaskChart() {
  return (
    <div className="chart-box">
      <h3>Task Progress</h3>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="value" fill="#ff7a00" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}