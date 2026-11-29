import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/reports.css";

export default function Reports() {
  const [searchQuery, setSearchQuery] = useState("");

  const reportsData = [
    { id: "2877", type: "Waste", location: "university", status: "In progress", statusClass: "progress", submitted: "Submitted" },
    { id: "2970", type: "Road", location: "Main Road", status: "Submitted", statusClass: "submitted", submitted: "Submitted" },
    { id: "2777", type: "Waste", location: "Public Garden", status: "Resolved", statusClass: "resolved", submitted: "Submitted" },
  ];

  const filteredReports = reportsData.filter((r) =>
    Object.values(r).some((val) =>
      val.toLowerCase().includes(searchQuery.trim().toLowerCase())
    )
  );

  const total = reportsData.length;
  const resolved = reportsData.filter((r) => r.statusClass === "resolved").length;
  const inProgress = reportsData.filter((r) => r.statusClass === "progress").length;

  return (
    <Layout
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      searchPlaceholder="Search reports..."
    >
      <h1 className="page-title">Reports</h1>

      <section className="statistics">
        <article className="stat-card">
          <div className="stat-icon"><i className="fa-solid fa-file-circle-exclamation"></i></div>
          <div className="stat-info">
            <h3>Total Reports</h3>
            <p>{total}</p>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon"><i className="fa-solid fa-shield-halved"></i></div>
          <div className="stat-info">
            <h3>Resolved</h3>
            <p>{resolved}</p>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon"><i className="fa-solid fa-clock-rotate-left"></i></div>
          <div className="stat-info">
            <h3>In progress</h3>
            <p>{inProgress}</p>
          </div>
        </article>
      </section>

      <section className="middle-section">
        <article className="city-status panel">
          <div className="section-title">
            <i className="fa-solid fa-location-dot"></i>
            <h2>City Status</h2>
          </div>
          <div className="city-map">
            <img src="/images/city-status-map.png" alt="Smart City Map" />
          </div>
        </article>

        <article className="report-details panel">
          <h2 className="details-title">Report Details</h2>
          <div className="report-info">
            <div className="info-item">
              <i className="fa-solid fa-trash-can"></i>
              <span>Waste</span>
              <span className="status-badge progress">In progress</span>
            </div>
            <div className="info-item">
              <i className="fa-solid fa-location-dot"></i>
              <span>university</span>
              <div className="report-time">
                <i className="fa-regular fa-clock"></i>
                <span>1 hours ago</span>
              </div>
            </div>
          </div>

          <div className="progress-tracker">
            <div className="progress-step completed"><span>✓</span></div>
            <div className="progress-line"></div>
            <div className="progress-step current"><span></span></div>
            <div className="progress-line"></div>
            <div className="progress-step pending"><span></span></div>
          </div>
        </article>
      </section>

      <section className="recent-reports panel">
        <h2 className="table-title">Recent Reports</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Location</th>
                <th>Status</th>
                <th>Submitted</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((row) => (
                <tr key={row.id} className="report-row">
                  <td>{row.id}</td>
                  <td>{row.type}</td>
                  <td>{row.location}</td>
                  <td>
                    <span className={`table-status ${row.statusClass}`}>{row.status}</span>
                  </td>
                  <td>{row.submitted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  );
}