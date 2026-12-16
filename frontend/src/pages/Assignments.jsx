import { useState } from "react";
import { ClipboardList, CalendarDays, CheckCircle2, Clock3, CircleAlert, Upload } from "lucide-react";

function getAssignmentStatus(assignment, now = new Date()) {
  if (assignment.status === "Submitted") return "Submitted";

  const [day, month, year] = assignment.dueDate.split(" ");
  const dueDate = new Date(`${month} ${day}, ${year}`);
  dueDate.setHours(23, 59, 59, 999);
  return dueDate < now ? "Overdue" : "Pending";
}

function Assignments() {
  const [assignments, setAssignments] = useState([
    { id: 1, title: "React.js Portfolio Website", course: "Full Stack Web Development", dueDate: "25 Nov 2026", marks: 20, status: "Pending" },
    { id: 2, title: "Python Data Analysis", course: "Python Programming", dueDate: "27 Nov 2026", marks: 30, status: "Submitted" },
    { id: 3, title: "Database Design Project", course: "Database Management", dueDate: "29 Nov 2026", marks: 25, status: "Pending" },
    { id: 4, title: "HTML/CSS Practice", course: "Web Development", dueDate: "20 Nov 2026", marks: 15, status: "Overdue" }
  ]);
  const [notice, setNotice] = useState("");
  const updateStatus = (id) => {
    const assignment = assignments.find((item) => item.id === id);
    setAssignments((previous) => previous.map((item) => item.id === id ? { ...item, status: "Submitted" } : item));
    setNotice(`${assignment.title} marked as submitted in this preview. Nothing was sent to a server.`);
  };
  const statuses = assignments.map((item) => getAssignmentStatus(item));
  const pending = statuses.filter((status) => status === "Pending").length;
  const submitted = statuses.filter((status) => status === "Submitted").length;
  const overdue = statuses.filter((status) => status === "Overdue").length;

  return (
    <div className="content">
      <header className="page-header">
        <div><p className="eyebrow">YOUR LEARNING</p><h2>Assignments</h2><p>Review sample due dates and preview status changes.</p></div>
      </header>
      <div className="stats stats-three">
        <div className="stat-card"><span className="stat-icon"><Clock3 aria-hidden="true" /></span><span className="stat-copy"><strong>{pending}</strong><span>Pending</span></span></div>
        <div className="stat-card"><span className="stat-icon"><CheckCircle2 aria-hidden="true" /></span><span className="stat-copy"><strong>{submitted}</strong><span>Submitted</span></span></div>
        <div className="stat-card"><span className="stat-icon"><CircleAlert aria-hidden="true" /></span><span className="stat-copy"><strong>{overdue}</strong><span>Overdue</span></span></div>
      </div>
      <section aria-labelledby="assignment-list-heading">
        <div className="section-heading-row content-heading-row"><div><h2 className="heading" id="assignment-list-heading">Assignment list</h2><p className="section-caption">Due dates and current submission status.</p></div></div>
        <div className="assignment-list">
          {assignments.map((item) => {
            const status = getAssignmentStatus(item);
            return (
            <article className="assignment-card" key={item.id}>
              <div className="assignment-details">
                <div className="assignment-icon"><ClipboardList aria-hidden="true" /></div>
                <div>
                  <h3>{item.title}</h3><p>{item.course}</p>
                  <div className="assignment-meta"><span><CalendarDays aria-hidden="true" />Due {item.dueDate}</span><span>{item.marks} marks</span></div>
                </div>
              </div>
              <div className="assignment-action">
                <span className={`status ${status.toLowerCase()}`}><span aria-hidden="true">{status === "Submitted" ? "✓" : status === "Overdue" ? "!" : "•"}</span>{status}</span>
                {status === "Pending" && <button className="course-btn" type="button" onClick={() => updateStatus(item.id)}><Upload aria-hidden="true" /> Mark submitted in preview</button>}
              </div>
            </article>
          );
          })}
        </div>
        {notice && <p className="form-feedback" role="status">{notice}</p>}
      </section>
    </div>
  );
}

export default Assignments;
