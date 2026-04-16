import "./main-Card.css";

export default function Cards({projects,value,percent,percentText}) {
  return (
    <>
      <div className="cards">
        <div className="card-data">
          <h2>{projects}</h2>
          <p>
            <strong>{value}</strong>
          </p>
          <div className="link">
            <a href="">
              <i className="fa-solid fa-arrow-up"></i>{percent}%
            </a>
            <p id="p">{percentText}</p>
          </div>
        </div>
        <div className="card-arrow">
          <span>
            <i className="fa-solid fa-up-right-and-down-left-from-center"></i>{" "}
          </span>
        </div>
      </div>
    </>
  );
}
