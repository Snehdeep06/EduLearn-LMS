import { Link } from "react-router-dom";
import {
  BookOpen,
  PlayCircle,
  TrendingUp,
  ArrowRight
} from "lucide-react";

function Dashboard() {
  const courses = [
    { name: "Full Stack Web Development", teacher: "John Smith", progress: 75, next: "Building responsive layouts" },
    { name: "Python Programming", teacher: "Sarah Johnson", progress: 55, next: "Working with data structures" },
    { name: "Database Management", teacher: "David Miller", progress: 90, next: "Reviewing database design" }
  ];
  const inProgressCount = courses.filter((course) => course.progress > 0 && course.progress < 100).length;
  const nextUpCourse = courses
    .filter((course) => course.progress < 100)
    .reduce((mostAdvanced, course) => course.progress > mostAdvanced.progress ? course : mostAdvanced, courses[0]);
  const averageProgress = courses.length
    ? Math.round(courses.reduce((total, course) => total + course.progress, 0) / courses.length)
    : 0;
  const stats = [
    { title: "Courses shown", value: courses.length, icon: BookOpen, destination: "/courses" },
    { title: "In progress", value: inProgressCount, icon: PlayCircle, destination: "/courses" },
    { title: "Average progress", value: `${averageProgress}%`, icon: TrendingUp, destination: "/courses" }
  ];

  return (
    <div className="content dashboard-content">
      <section className="welcome dashboard-welcome" aria-labelledby="welcome-heading">
        <div>
          <p className="eyebrow">YOUR LEARNING</p>
          <h2 id="welcome-heading">Welcome back</h2>
          <p>
            Your next step: <strong>{nextUpCourse.next}</strong> in {nextUpCourse.name}.
          </p>
        </div>
        <Link className="course-btn" to="/courses">
          <PlayCircle aria-hidden="true" /> Continue learning
        </Link>
      </section>

      <section aria-labelledby="overview-heading">
        <div className="section-heading-row">
          <div>
            <h2 className="heading" id="overview-heading">Your learning at a glance</h2>
            <p className="section-caption">Summary calculated from the sample courses shown below.</p>
          </div>
        </div>
        <div className="stats stats-three">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <Link className="stat-card stat-link" key={item.title} to={item.destination}>
                <span className="stat-icon"><Icon aria-hidden="true" /></span>
                <span className="stat-copy"><strong>{item.value}</strong><span>{item.title}</span></span>
                <ArrowRight className="stat-arrow" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="dashboard-courses" aria-labelledby="courses-heading">
        <div className="section-heading-row">
          <div>
            <h2 className="heading" id="courses-heading">Sample courses</h2>
            <p className="section-caption">Preview progress and example next topics.</p>
          </div>
          <Link className="text-link" to="/courses">All courses <ArrowRight aria-hidden="true" /></Link>
        </div>

        <div className="dashboard-course-list">
          {courses.map((course) => (
            <article className="dashboard-course" key={course.name}>
              <div className="course-icon"><BookOpen aria-hidden="true" /></div>
              <div className="dashboard-course-info">
                <div className="course-title-row">
                  <div>
                    <h3>{course.name}</h3>
                    <p>Instructor: {course.teacher}</p>
                  </div>
                  <span className="course-percent">{course.progress}%</span>
                </div>
                <div
                  className="progress"
                  role="progressbar"
                  aria-label={`${course.name} progress`}
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow={course.progress}
                >
                  <div style={{ width: `${course.progress}%` }} />
                </div>
                <p className="next-lesson">Sample next topic: {course.next}</p>
              </div>
              <Link className="course-open-link" to="/courses" aria-label={`Find ${course.name} in My Courses`}>
                <ArrowRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
