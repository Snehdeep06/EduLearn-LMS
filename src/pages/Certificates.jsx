import { useState } from "react";
import {
  Award,
  Download,
  Calendar,
  CheckCircle,
  Search,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useUserTable } from "../hooks/useUserTable";

function Certificates() {
  const { profile } = useAuth();
  const { rows, loading, error } = useUserTable("certificates");
  const [search, setSearch] = useState("");

  const filtered = rows.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const downloadCertificate = (certificate) => {
    const date = certificate.issued_on
      ? new Date(certificate.issued_on + "T00:00:00").toLocaleDateString(
          "en-GB",
          { day: "numeric", month: "long", year: "numeric" }
        )
      : "—";

    const content = `
EDULEARN LMS
CERTIFICATE OF COMPLETION

This certificate is proudly presented to

${profile?.full_name || "Student"}

For successfully completing:
${certificate.title}

Instructor: ${certificate.instructor || "EduLearn"}
Date: ${date}
Certificate ID: ${certificate.certificate_id || "EDU"}

Congratulations!
`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${certificate.title.replace(/\s+/g, "-")}-Certificate.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const formatDate = (d) => {
    if (!d) return "—";
    return new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="content">
      <div className="welcome">
        <div>
          <h1>My Certificates</h1>
          <p>Celebrate your learning achievements.</p>
        </div>
        <Award size={52} className="welcome-icon" />
      </div>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-icon stat-done">
            <Award size={24} />
          </span>
          <h2>{rows.length}</h2>
          <p>Earned Certificates</p>
        </div>
        <div className="stat-card">
          <span className="stat-icon">
            <CheckCircle size={24} />
          </span>
          <h2>100%</h2>
          <p>Verified Courses</p>
        </div>
      </div>

      <h2 className="heading">Your Achievements</h2>

      <div className="certificate-search">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search certificates..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && (
        <p className="page-error">
          <AlertCircle size={16} /> {error}
        </p>
      )}

      {loading ? (
        <div className="center-loading">
          <Loader2 className="spin" size={34} />
        </div>
      ) : (
        <div className="certificate-grid">
          {filtered.map((certificate) => (
            <div className="certificate-card" key={certificate.id}>
              <div className="certificate-icon">
                <Award size={42} />
              </div>

              <span className="verified">
                <CheckCircle size={15} /> Completed
              </span>

              <h3>{certificate.title}</h3>
              <p>Instructor: {certificate.instructor || "EduLearn"}</p>
              <p>
                <Calendar size={15} /> {formatDate(certificate.issued_on)}
              </p>
              <small>ID: {certificate.certificate_id || "—"}</small>

              <button
                className="course-btn"
                onClick={() => downloadCertificate(certificate)}
              >
                <Download size={17} /> Download Certificate
              </button>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="empty-state wide">
              <Award size={36} />
              <h3>No certificates found</h3>
              <p>
                Finish a course to 100% and a certificate will appear here
                automatically.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Certificates;
