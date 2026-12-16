import { useState } from "react";
import { CalendarDays, Clock3, CheckCircle2, Circle, Plus, Trash2 } from "lucide-react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function StudySchedule() {
  const [sessions, setSessions] = useState([
    { id: 1, day: "Monday", subject: "React JS", time: "10:00 AM - 11:00 AM", completed: true },
    { id: 2, day: "Tuesday", subject: "Node.js", time: "11:00 AM - 12:00 PM", completed: false },
    { id: 3, day: "Wednesday", subject: "MongoDB", time: "10:00 AM - 11:00 AM", completed: false },
    { id: 4, day: "Thursday", subject: "JavaScript", time: "12:00 PM - 1:00 PM", completed: true },
    { id: 5, day: "Friday", subject: "Project Work", time: "2:00 PM - 3:00 PM", completed: false }
  ]);
  const [newSubject, setNewSubject] = useState("");
  const [newDay, setNewDay] = useState("Monday");
  const [newTime, setNewTime] = useState("10:00 AM - 11:00 AM");
  const [notice, setNotice] = useState("");
  const completedCount = sessions.filter((session) => session.completed).length;

  const toggleComplete = (id) => {
    setSessions((previous) => previous.map((session) => session.id === id ? { ...session, completed: !session.completed } : session));
  };

  const addSession = (event) => {
    event.preventDefault();
    const subject = newSubject.trim();
    if (!subject) {
      setNotice("Enter a subject before adding the session.");
      return;
    }
    setSessions((previous) => [...previous, { id: previous.reduce((largestId, session) => Math.max(largestId, session.id), 0) + 1, day: newDay, subject, time: newTime.trim() || "Time not set", completed: false }]);
    setNewSubject("");
    setNotice("Session added to this preview. It won’t be saved to an account.");
  };

  const deleteSession = (id, subject) => {
    setSessions((previous) => previous.filter((session) => session.id !== id));
    setNotice(`${subject} removed from this preview.`);
  };

  return (
    <div className="content">
      <header className="page-header">
        <div><p className="eyebrow">YOUR LEARNING</p><h2>Study schedule</h2><p>Make space for focused study throughout your week.</p></div>
      </header>
      <div className="stats stats-three">
        <div className="stat-card"><span className="stat-icon"><CalendarDays aria-hidden="true" /></span><span className="stat-copy"><strong>{sessions.length}</strong><span>Total sessions</span></span></div>
        <div className="stat-card"><span className="stat-icon"><CheckCircle2 aria-hidden="true" /></span><span className="stat-copy"><strong>{completedCount}</strong><span>Completed</span></span></div>
        <div className="stat-card"><span className="stat-icon"><Clock3 aria-hidden="true" /></span><span className="stat-copy"><strong>{sessions.length - completedCount}</strong><span>Remaining</span></span></div>
      </div>

      <section aria-labelledby="add-session-heading">
        <div className="section-heading-row content-heading-row"><div><h2 className="heading" id="add-session-heading">Add a study session</h2><p className="section-caption">Plan a small, focused block of learning.</p></div></div>
        <form className="schedule-form" onSubmit={addSession}>
          <div className="schedule-field"><label htmlFor="session-subject">Subject</label><input id="session-subject" type="text" placeholder="e.g. React fundamentals" value={newSubject} onChange={(event) => setNewSubject(event.target.value)} required /></div>
          <div className="schedule-field"><label htmlFor="session-day">Day</label><select id="session-day" value={newDay} onChange={(event) => setNewDay(event.target.value)}>{days.map((day) => <option key={day} value={day}>{day}</option>)}</select></div>
          <div className="schedule-field"><label htmlFor="session-time">Time</label><input id="session-time" type="text" value={newTime} onChange={(event) => setNewTime(event.target.value)} placeholder="e.g. 10:00 AM - 11:00 AM" /></div>
          <button type="submit" className="course-btn"><Plus aria-hidden="true" /> Add session</button>
        </form>
        {notice && <p className="form-feedback" role="status">{notice}</p>}
      </section>

      <section aria-labelledby="timetable-heading">
        <div className="section-heading-row content-heading-row"><div><h2 className="heading" id="timetable-heading">Weekly timetable</h2><p className="section-caption">Your study plan, grouped by session.</p></div></div>
        <div className="schedule-list">
          {sessions.map((session) => (
            <article className="schedule-card" key={session.id}>
              <button className="complete-btn" type="button" aria-label={`Mark ${session.subject} as ${session.completed ? "incomplete" : "complete"}`} aria-pressed={session.completed} onClick={() => toggleComplete(session.id)}>
                {session.completed ? <CheckCircle2 aria-hidden="true" /> : <Circle aria-hidden="true" />}
              </button>
              <div className="schedule-details">
                <h3>{session.subject}</h3>
                <p><CalendarDays aria-hidden="true" /> {session.day}</p>
                <p><Clock3 aria-hidden="true" /> {session.time}</p>
              </div>
              <span className={session.completed ? "schedule-done" : "schedule-pending"}>{session.completed ? "Completed" : "Pending"}</span>
              <button className="delete-btn" type="button" aria-label={`Delete ${session.subject} session`} onClick={() => deleteSession(session.id, session.subject)}><Trash2 aria-hidden="true" /></button>
            </article>
          ))}
          {sessions.length === 0 && <p className="empty-state" role="status">No study sessions yet. Add one above to plan your week.</p>}
        </div>
      </section>
    </div>
  );
}

export default StudySchedule;
