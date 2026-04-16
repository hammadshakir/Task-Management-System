import Navbar from "../../navbar/navbar";
import "./help.css";

export default function HelpRoute() {
  return (
    <>
      <Navbar />

      <div className="help-container">
        <div className="help-card">
          <h2>Help & Support</h2>

          <div className="faq">
            <h4><b>Q1: </b>How to create a task?</h4>
            <p>Go to dashboard and click on "Add Task" button.</p>
          </div>

          <div className="faq">
            <h4><b>Q2: </b>How to assign task?</h4>
            <p>Select user from dropdown while creating task.</p>
          </div>

          <div className="faq">
            <h4><b>Q3: </b>How to check task status?</h4>
            <p>Open task list and see status (Pending / Completed).</p>
          </div>

          <div className="faq">
            <h4><b>Q4: </b>Calendar use kya hai?</h4>
            <p>It shows tasks based on dates (timeline view).</p>
          </div>

          <div className="contact-box">
            <h3>Need More Help?</h3>
            <p>Email: support@taskapp.com</p>
            <p>We usually reply within 24 hours.</p>
          </div>
        </div>
      </div>
    </>
  );
}