import { useState } from "react";
import {
  BookOpen,
  Clock,
  User,
  PlayCircle,
  Plus,
  Loader2,
  AlertCircle,
  Trash2,
} from "lucide-react";
import { useUserTable } from "../hooks/useUserTable";
import { supabase } from "../lib/supabase";

function Courses() {
  const { rows, loading, error, insert, update, remove } =
    useUserTable("courses");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [instructor, setInstructor] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [duration, setDuration] = useState("8");
  const [lessons, setLessons] = useState("20");
  const [formError, setFormError] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!title.trim()) {
      setFormError("Please enter a course title.");
      return;
    }

    const created = await insert({
      title: title.trim(),
      instructor: instructor.trim(),
      category,
      duration_weeks: Number(duration) || 8,
      lessons: Number(lessons) || 20,
      progress: 0,
    });

    if (created) {
      setTitle("");
      setInstructor("");
      setShowForm(false);
    }
  };

  const bumpProgress = async (course) => {
    const next = Math.min(100, course.progress + 10);
    await update(course.id, { progress: next });

    if (next === 100) {
      // Auto-issue a certificate when a course hits 100%
      await supabase.from("certificates").insert({
        title: course.title,
        instructor: course.instructor || "EduLearn",
        certificate_id: `EDU-${Date.now().toString().slice(-6)}`,
        issued_on: new Date().toISOString().slice(0, 10),
      });
    }
  };

  const inProgress = rows.filter((c) => c.progress < 100).length;
  const totalHours = rows.reduce((sum, c) => sum + (c.duration_weeks || 0) * 3, 0);

  return (
    <div className="content">
      <div className="welcome">
        <div>
          <h1>My Learning Courses</h1>
          <p>Learn new skills and improve your knowledge.</p>
        </div>
        <BookOpen size={52} className="welcome-icon" />
      </div>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-icon">
            <BookOpen size={24} />
          </span>
          <h2>{rows.length}</h2>
          <p>Total Courses</p>
        </div>
        <div className="stat-card">
          <span className="stat-icon">
            <PlayCircle size={24} />
          </span>
          <h2>{inProgress}</h2>
          <p>In Progress</p>
        </div>
        <div className="stat-card">
          <span className="stat-icon">
            <Clock size={24} />
          </span>
          <h2>{totalHours}</h2>
          <p>Learning Hours</p>
        </div>
      </div>

      <div className="section-head">
        <h2 className="heading">Enrolled Courses</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={17} /> Add Course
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
            placeholder="Course title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Instructor name"
            value={instructor}
            onChange={(e) => setInstructor(e.target.value)}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {["Web Development", "Programming", "Database", "Frontend", "Design", "General"].map(
              (c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              )
            )}
          </select>
          <input
            type="number"
            min="1"
            placeholder="Weeks"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
          <input
            type="number"
            min="1"
            placeholder="Lessons"
            value={lessons}
            onChange={(e) => setLessons(e.target.value)}
          />
          {formError && <p className="auth-error">{formError}</p>}
          <button type="submit" className="btn-primary">
            Save Course
          </button>
        </form>
      )}

      {loading ? (
        <div className="center-loading">
          <Loader2 className="spin" size={34} />
        </div>
      ) : rows.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={36} />
          <h3>No courses yet</h3>
          <p>Click "Add Course" to enroll in your first course.</p>
        </div>
      ) : (
        <div className="courses">
          {rows.map((course) => (
            <div className="course-card" key={course.id}>
              <div className="course-icon">
                <BookOpen size={32} />
              </div>
              <div className="course-info">
                <small>{course.category}</small>
                <h3>{course.title}</h3>
                <p>
                  <User size={15} /> {course.instructor || "Self-paced"}
                </p>
                <p>
                  <Clock size={15} /> {course.duration_weeks} Weeks ·{" "}
                  {course.lessons} Lessons
                </p>
                <div className="progress">
                  <div style={{ width: `${course.progress}%` }} />
                </div>
                <small>{course.progress}% Completed</small>
                <div className="course-actions">
                  <button
                    className="course-btn"
                    onClick={() => bumpProgress(course)}
                    disabled={course.progress >= 100}
                  >
                    {course.progress >= 100 ? "Completed" : (
                      <>
                        <PlayCircle size={17} /> Continue (+10%)
                      </>
                    )}
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => remove(course.id)}
                    aria-label="Delete course"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;
