import { useState } from "react";
import "./calendar.css";
import Navbar from "../../navbar/navbar";

export default function Calendar() {
  const [date, setDate] = useState(new Date());
  const [selected, setSelected] = useState(null);

  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const today = new Date();

  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(<div className="empty" key={"e" + i}></div>);
  }

  for (let i = 1; i <= lastDate; i++) {
    const isToday =
      i === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();

    const isSelected =
      selected &&
      i === selected.getDate() &&
      month === selected.getMonth() &&
      year === selected.getFullYear();

    days.push(
      <div
        key={i}
        onClick={() => setSelected(new Date(year, month, i))}
        className={`day ${isToday ? "today" : ""} ${
          isSelected ? "selected" : ""
        }`}
      >
        {i}
      </div>
    );
  }

  const changeMonth = (type) => {
    if (type === "prev") {
      setDate(new Date(year, month - 1, 1));
    } else {
      setDate(new Date(year, month + 1, 1));
    }
  };

  return (
    <>
    <Navbar/>
    <div className="calendar-container">
      <div className="calendar-card">
        <div className="calendar-header">
          <button onClick={() => changeMonth("prev")}>◀</button>

          <h2>
            {date.toLocaleString("default", { month: "long" })} {year}
          </h2>

          <button onClick={() => changeMonth("next")}>▶</button>
        </div>

        <div className="weekdays">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        <div className="days">{days}</div>
      </div>
    </div>
</>
  );
}