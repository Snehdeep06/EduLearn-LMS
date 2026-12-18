import { useState } from "react";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  Circle,
  Plus,
  Trash2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useUserTable } from "../hooks/useUserTable";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function StudySchedule() {
  const { rows, loading, error, insert, update, remove } =
    useUserTable("study_sessions", "created_at", true);

  const [newSubject, setNewSubject] = useState("");
  const [newDay, setNewDay] = useState("Monday");
  const [newTime, setNewTime] = useState("10:00 - 11:00");
  const [formError, setFormError] = useState("");

  const completedCount = rows.filter((s) => s.completed).length;

  const toggleComplete = (session) => {
    update(session.id, { completed: !session.completed });
  };

  const addSession = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!newSubject.trim()) {
      setFormError("Please enter a subject name.");
      return;
    }

    const created = await insert({
      day: newDay,
      subject: newSubject.trim(),
      time_slot: newTime.trim(),
      completed: false,
    });

    if (created) setNewSubject("");
  };

  return (
    <div className="content">
      <div className="welcome">
        <div>
          <h1>My Study Schedule</h1>
          <p>Plan your learning and stay consistent.</p>
        </div>
        <CalendarDays size={52} className="welcome-icon" />
      </div>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-icon">
            <CalendarDays size={24} />
          </span>
          <h2>{rows.length}</h2>
          <p>Total Sessions</p>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-done">
            <CheckCircle size={24} />
          </span>
          <h2>{completedCount}</h2>
          <p>Completed</p>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-pending">
            <Clock size={24} />
          </span>
          <h2>{rows.length - completedCount}</h2>
          <p>Remaining</p>
        </div>
      </div>

      <h2 className="heading">Add Study Session</h2>

      <form className="inline-form" onSubmit={addSession}>
        <input
          type="text"
          placeholder="Enter subject name"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
        />
        <select value={newDay} onChange={(e) => setNewDay(e.target.value)}>
          {DAYS.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={newTime}
          onChange={(e) => setNewTime(e.target.value)}
          placeholder="Enter time"
        />
        {formError && <p className="auth-error">{formError}</p>}
        <button type="submit" className="btn-primary">
          <Plus size={17} /> Add Session
        </button>
      </form>

      {error && (
        <p className="page-error">
          <AlertCircle size={16} /> {error}
        </p>
      )}

      <h2 className="heading">Weekly Timetable</h2>

      {loading ? (
        <div className="center-loading">
          <Loader2 className="spin" size={34} />
        </div>
      ) : rows.length === 0 ? (
        <div className="empty-state">
          <CalendarDays size={36} />
          <h3>No study sessions yet</h3>
          <p>Add a session above to build your weekly timetable.</p>
        </div>
      ) : (
        <div className="schedule-list">
          {rows.map((session) => (
            <div
              className={`schedule-card ${session.completed ? "session-done" : ""}`}
              key={session.id}
            >
              <button
                className="complete-btn"
                onClick={() => toggleComplete(session)}
                title="Mark complete"
                aria-label="Toggle complete"
              >
                {session.completed ? (
                  <CheckCircle color="#16a34a" size={24} />
                ) : (
                  <Circle color="#2563eb" size={24} />
                )}
              </button>

              <div className="schedule-details">
                <h3>{session.subject}</h3>
                <p>
                  <CalendarDays size={15} /> {session.day}
                </p>
                <p>
                  <Clock size={15} /> {session.time_slot}
                </p>
              </div>

              <span
                className={session.completed ? "schedule-done" : "schedule-pending"}
              >
                {session.completed ? "Completed" : "Pending"}
              </span>

              <button
                className="delete-btn"
                onClick={() => remove(session.id)}
                title="Delete session"
                aria-label="Delete session"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudySchedule;
