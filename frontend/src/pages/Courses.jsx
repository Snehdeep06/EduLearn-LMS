import { useState } from "react";
import { BookOpen, Clock3, UserRound, PlayCircle, CircleHelp, Search, TrendingUp, X } from "lucide-react";

function Courses() {
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All subjects");
  const courses = [
    { id: 1, title: "Full Stack Web Development", instructor: "John Smith", duration: "12 Weeks", lessons: 24, progress: 75, category: "Web Development" },
    { id: 2, title: "Python Programming", instructor: "Sarah Johnson", duration: "8 Weeks", lessons: 20, progress: 55, category: "Programming" },
    { id: 3, title: "Database Management System", instructor: "David Miller", duration: "6 Weeks", lessons: 20, progress: 90, category: "Database" },
    { id: 4, title: "React JS Development", instructor: "Robert Wilson", duration: "10 Weeks", lessons: 30, progress: 40, category: "Frontend" }
  ];
  const categories = ["All subjects", ...new Set(courses.map((course) => course.category))];
  const normalizedQuery = query.trim().toLowerCase();
  const filteredCourses = courses.filter((course) => {
    const matchesQuery = [course.title, course.instructor, course.category]
      .some((value) => value.toLowerCase().includes(normalizedQuery));
    const matchesCategory = activeCategory === "All subjects" || course.category === activeCategory;
    return matchesQuery && matchesCategory;
  });
  const inProgressCount = filteredCourses.filter((course) => course.progress > 0 && course.progress < 100).length;
  const averageProgress = filteredCourses.length
    ? Math.round(filteredCourses.reduce((total, course) => total + course.progress, 0) / filteredCourses.length)
    : 0;

  return (
    <div className="content">
      <header className="page-header">
        <div>
          <p className="eyebrow">YOUR LEARNING</p>
          <h2>My courses</h2>
          <p>Search the preview list by course, instructor, or subject.</p>
        </div>
      </header>

      <section aria-labelledby="enrolled-heading">
        <div className="section-heading-row">
          <div>
            <h2 className="heading" id="enrolled-heading">Courses in this preview</h2>
            <p className="section-caption">Results update as you type.</p>
          </div>
        </div>
        <label className="certificate-search course-search" htmlFor="course-search">
          <Search aria-hidden="true" />
          <input id="course-search" type="search" aria-label="Search course previews by name, instructor, or subject" placeholder="Search courses, instructors, or subjects" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <div className="course-filters" role="group" aria-label="Filter courses by subject">
          {categories.map((category) => (
            <button
              className={`course-filter${activeCategory === category ? " is-active" : ""}`}
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="stats course-stats stats-three">
          <div className="stat-card"><span className="stat-icon"><BookOpen aria-hidden="true" /></span><span className="stat-copy"><strong>{filteredCourses.length}</strong><span>Courses shown</span></span></div>
          <div className="stat-card"><span className="stat-icon"><PlayCircle aria-hidden="true" /></span><span className="stat-copy"><strong>{inProgressCount}</strong><span>In progress</span></span></div>
          <div className="stat-card"><span className="stat-icon"><TrendingUp aria-hidden="true" /></span><span className="stat-copy"><strong>{averageProgress}%</strong><span>Average progress</span></span></div>
        </div>

        <div className="courses course-page-list">
          {filteredCourses.map((course) => (
            <article className="course-card" key={course.id}>
              <div className="course-icon"><BookOpen aria-hidden="true" /></div>
              <div className="course-info">
                <small>{course.category}</small>
                <h3>{course.title}</h3>
                <p><UserRound aria-hidden="true" /> {course.instructor}</p>
                <p><Clock3 aria-hidden="true" /> {course.duration} · {course.lessons} lessons</p>
                <div className="course-progress-row">
                  <div className="progress" role="progressbar" aria-label={`${course.title} progress`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={course.progress}>
                    <div style={{ width: `${course.progress}%` }} />
                  </div>
                  <span>{course.progress}%</span>
                </div>
                <button
                  className="course-btn"
                  type="button"
                  onClick={() => setNotice(`${course.title} lessons aren’t available in this preview yet.`)}
                >
                  <PlayCircle aria-hidden="true" /> Continue learning
                </button>
              </div>
            </article>
          ))}
        </div>
        {filteredCourses.length === 0 && (
          <div className="empty-state" role="status">
            <p>No preview courses match your search and subject filters.</p>
            <button
              className="text-button"
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All subjects");
              }}
            >
              <X aria-hidden="true" /> Clear search and filters
            </button>
          </div>
        )}
        {notice && <p className="course-notice" role="status"><CircleHelp aria-hidden="true" /> {notice}</p>}
      </section>
    </div>
  );
}

export default Courses;
