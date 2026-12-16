import { useState } from "react";
import { Award, Download, CalendarDays, CircleHelp, Search } from "lucide-react";

function Certificates() {
  const [search, setSearch] = useState("");
  const certificates = [
    { id: 1, title: "HTML and CSS Fundamentals", instructor: "John Smith", date: "15 October 2026", certificateId: "EDU-2026-001" },
    { id: 2, title: "Python Programming", instructor: "Sarah Johnson", date: "20 October 2026", certificateId: "EDU-2026-002" },
    { id: 3, title: "JavaScript Development", instructor: "David Miller", date: "10 November 2026", certificateId: "EDU-2026-003" }
  ];
  const normalizedSearch = search.trim().toLowerCase();
  const filteredCertificates = certificates.filter((certificate) =>
    [certificate.title, certificate.certificateId].some((value) => value.toLowerCase().includes(normalizedSearch))
  );

  const downloadCertificateDetails = (certificate) => {
    const content = `EDULEARN LMS — SAMPLE RECORD\nThis preview file is not a verified certificate or proof of completion.\n\nStudent: Not provided in this preview\nCourse: ${certificate.title}\nInstructor: ${certificate.instructor}\nDate shown: ${certificate.date}\nRecord ID: ${certificate.certificateId}\n`;
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${certificate.title}-details.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="content">
      <header className="page-header">
        <div><p className="eyebrow">YOUR LEARNING</p><h2>Certificates</h2><p>Preview-only records; no credentials are independently verified.</p></div>
      </header>
      <div className="stats stats-two">
        <div className="stat-card"><span className="stat-icon"><Award aria-hidden="true" /></span><span className="stat-copy"><strong>{certificates.length}</strong><span>Sample records</span></span></div>
        <div className="stat-card"><span className="stat-icon"><CircleHelp aria-hidden="true" /></span><span className="stat-copy"><strong>Unavailable</strong><span>Credential verification</span></span></div>
      </div>
      <section aria-labelledby="achievements-heading">
        <div className="section-heading-row content-heading-row"><div><h2 className="heading" id="achievements-heading">Sample certificate records</h2><p className="section-caption">Search by course title or record ID. Downloads are text details, not credentials.</p></div></div>
        <label className="certificate-search" htmlFor="certificate-search">
          <Search aria-hidden="true" />
          <input id="certificate-search" type="search" aria-label="Search by course title or record ID" placeholder="Search by course title or record ID" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <div className="certificate-grid">
          {filteredCertificates.map((certificate) => (
            <article className="certificate-card" key={certificate.id}>
              <div className="certificate-icon"><Award aria-hidden="true" /></div>
              <span className="record-status"><CircleHelp aria-hidden="true" /> Sample record</span>
              <h3>{certificate.title}</h3>
              <p>Instructor: {certificate.instructor}</p>
              <p><CalendarDays aria-hidden="true" /> {certificate.date}</p>
              <small>Certificate ID: {certificate.certificateId}</small>
              <button className="course-btn" type="button" onClick={() => downloadCertificateDetails(certificate)}><Download aria-hidden="true" /> Download details (.txt)</button>
            </article>
          ))}
        </div>
        {filteredCertificates.length === 0 && <p className="empty-state" role="status">No preview records match “{search}”. Try a different title or record ID.</p>}
      </section>
    </div>
  );
}

export default Certificates;
