import { useMemo } from "react";
import {
  BookOpen,
  Clock,
  Award,
  ClipboardList,
  TrendingUp,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useUserTable } from "../hooks/useUserTable";

function Dashboard() {
  const { profile } = useAuth();
  const courses = useUserTable("courses");
  const assignments = useUserTable("assignments");
  const certificates = useUserTable("certificates");
  const sessions = useUserTable("study_sessions");

  const loading = courses.loading || assignments.loading || certificates.loading;

  const stats = useMemo(
    () => [
      {
        title: "Enrolled Courses",
        value: courses.rows.length,
        icon: BookOpen,
      },
      {
        title: "Learning Hours",
        value: courses.rows.reduce((sum, c) => sum + (c.duration_weeks || 0) * 3, 0),
        icon: Clock,
      },
      {
        title: "Certificates",
        value: certificates.rows.length,
        icon: Award,
      },
      {
        title: "Assignments",
        value: assignments.rows.filter((a) => a.status === "Pending").length,
        icon: ClipboardList,
      },
    ],
    [courses.rows, certificates.rows, assignments.rows]
  );

  const avgProgress = courses.rows.length
    ? Math.round(
        courses.rows.reduce((sum, c) => sum + (c.progress || 0), 0) /
          courses.rows.length
      )
    : 0;

  const completedSessions = sessions.rows.filter((s) => s.completed).length;

  if (loading) {
    return (
      <div className="content center-loading">
        <Loader2 className="spin" size={36} />
        <p>Loading your learning overview…</p>
      </div>
    );
  }

  return (
    <div className="content">
      <div className="welcome">
        <div>
          <h1>Welcome back, {(profile?.full_name || "Student").split(" ")[0]}!</h1>
          <p>Continue your learning journey with EduLearn.</p>
        </div>
        <TrendingUp size={52} className="welcome-icon" />
      </div>

      <h2 className="heading">Learning Overview</h2>

      <div className="stats">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div className="stat-card" key={item.title}>
              <span className="stat-icon">
                <Icon size={26} />
              </span>
              <h2>{item.value}</h2>
              <p>{item.title}</p>
            </div>
          );
        })}
      </div>

      {courses.error && (
        <p className="page-error">
          <AlertCircle size={16} /> {courses.error}
        </p>
      )}

      <h2 className="heading">My Courses</h2>

      {courses.rows.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={36} />
          <h3>No courses yet</h3>
          <p>Add your first course to start tracking progress.</p>
          <Link to="/courses" className="btn-primary">
            Go to Courses
          </Link>
        </div>
      ) : (
        <div className="courses">
          {courses.rows.slice(0, 3).map((course) => (
            <div className="course-card" key={course.id}>
              <div className="course-icon">
                <BookOpen size={30} />
              </div>
              <div className="course-info">
                <h3>{course.title}</h3>
                <p>Instructor: {course.instructor || "—"}</p>
                <div className="progress">
                  <div style={{ width: `${course.progress}%` }} />
                </div>
                <small>{course.progress}% Completed</small>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="heading">Learning Activity</h2>

      <div className="activity-card">
        <span className="stat-icon">
          <TrendingUp size={26} />
        </span>
        <div>
          <h3>
            {avgProgress}% average course progress · {completedSessions} of{" "}
            {sessions.rows.length} study sessions done
          </h3>
          <p>
            {avgProgress >= 70
              ? "Excellent work — you're almost there!"
              : "Keep going — consistency beats intensity."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
