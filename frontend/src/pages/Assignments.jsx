import { useState } from "react";
import {
  ClipboardList,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  Loader2,
  Trash2,
} from "lucide-react";
import { useUserTable } from "../hooks/useUserTable";

const STATUSES = ["Pending", "Submitted", "Overdue"];

function Assignments() {
  const { rows, loading, error, insert, update, remove } =
    useUserTable("assignments", "due_date", true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [courseTitle, setCourseTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [marks, setMarks] = useState("20");
  const [formError, setFormError] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!title.trim()) {
      setFormError("Please enter an assignment title.");
      return;
    }

    const created = await insert({
      title: title.trim(),
      course_title: courseTitle.trim(),
      status: "Pending",
      due_date: dueDate || null,
      marks: Number(marks) || 0,
    });

    if (created) {
      setTitle("");
      setCourseTitle("");
      setDueDate("");
      setShowForm(false);
    }
  };

  const submitAssignment = async (item) => {
    await update(item.id, { status: "Submitted" });
  };

  const pending = rows.filter((i) => i.status === "Pending").length;
  const submitted = rows.filter((i) => i.status === "Submitted").length;
  const overdue = rows.filter((i) => i.status === "Overdue").length;

  const formatDate = (d) => {
    if (!d) return "No due date";
    const date = new Date(d + "T00:00:00");
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="content">
      <div className="welcome">
        <div>
          <h1>My Assignments</h1>
          <p>Manage and track your learning assignments.</p>
        </div>
        <ClipboardList size={52} className="welcome-icon" />
      </div>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-icon stat-pending">
            <Clock size={24} />
          </span>
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-done">
            <CheckCircle size={24} />
          </span>
          <h2>{submitted}</h2>
          <p>Submitted</p>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-overdue">
            <AlertCircle size={24} />
          </span>
          <h2>{overdue}</h2>
          <p>Overdue</p>
        </div>
      </div>

      <div className="section-head">
        <h2 className="heading">Assignment List</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={17} /> Add Assignment
        </button>
      </div>

      {error && (
        <p className="page-error">
          <AlertCircle size={16} /> {error}
        </p>
      )}

      {showForm && (
        <form className="inline-form" onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Assignment title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Course name"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="Marks"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />
          {formError && <p className="auth-error">{formError}</p>}
          <button type="submit" className="btn-primary">
            Save Assignment
          </button>
        </form>
      )}

      {loading ? (
        <div className="center-loading">
          <Loader2 className="spin" size={34} />
        </div>
      ) : rows.length === 0 ? (
        <div className="empty-state">
          <ClipboardList size={36} />
          <h3>No assignments yet</h3>
          <p>Add your first assignment to start tracking deadlines.</p>
        </div>
      ) : (
        <div className="assignment-list">
          {rows.map((item) => (
            <div className="assignment-card" key={item.id}>
              <div className="assignment-details">
                <div className="assignment-icon">
                  <ClipboardList size={24} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.course_title || "General"}</p>
                  <div className="assignment-meta">
                    <span>
                      <Calendar size={15} />
                      {formatDate(item.due_date)}
                    </span>
                    <span>{item.marks} Marks</span>
                  </div>
                </div>
              </div>

              <div className="assignment-action">
                <span className={`status ${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
                {item.status === "Pending" && (
                  <button
                    className="course-btn"
                    onClick={() => submitAssignment(item)}
                  >
                    <CheckCircle size={16} /> Mark Submitted
                  </button>
                )}
                <button
                  className="delete-btn"
                  onClick={() => remove(item.id)}
                  aria-label="Delete assignment"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Assignments;
