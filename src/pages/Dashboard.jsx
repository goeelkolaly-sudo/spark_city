import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");

  const alerts = [
    { id: 1, text: "Traffic Heavy", type: "warning" },
    { id: 2, text: "Smoke Detected", type: "danger" },
  ];

  const filteredAlerts = alerts.filter((a) =>
    a.text.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const bars = [
    { h: "25%", muted: false }, { h: "18%", muted: false }, { h: "22%", muted: false },
    { h: "35%", muted: false }, { h: "38%", muted: false }, { h: "45%", muted: false },
    { h: "48%", muted: false }, { h: "55%", muted: false }, { h: "80%", muted: false },
    { h: "100%", muted: false }, { h: "88%", muted: false }, { h: "65%", muted: true },
    { h: "75%", muted: true }, { h: "35%", muted: true }, { h: "25%", muted: true },
    { h: "22%", muted: true }, { h: "18%", muted: true }, { h: "15%", muted: true },
  ];

  return (
    <Layout
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      searchPlaceholder="Search alerts..."
    >
      <h1 className="dashboard-title">Dashboard</h1>

      <section className="statistics">
        <article className="stat-card">
          <div className="stat-icon">
            <i className="fa-solid fa-car"></i>
          </div>
          <div className="stat-info">
            <h3>Traffic Flow</h3>
            <p>92%</p>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon">
            <i className="fa-solid fa-wind"></i>
          </div>
          <div className="stat-info">
            <h3>Air Quality</h3>
            <p>Good</p>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon">
            <i className="fa-solid fa-recycle"></i>
          </div>
          <div className="stat-info">
            <h3>Waste Level</h3>
            <p className="yellow">68%</p>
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

        <article className="alerts panel">
          <div className="section-title">
            <i className="fa-solid fa-bell"></i>
            <h2>Recent Alerts</h2>
            <i className="fa-solid fa-chevron-right arrow"></i>
          </div>
          <div className="alert-list">
            {filteredAlerts.map((alert) => (
              <div className="alert-item" key={alert.id}>
                <i className={`fa-solid fa-triangle-exclamation ${alert.type}`}></i>
                <span>{alert.text}</span>
                <i className="fa-solid fa-chevron-right"></i>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="bottom-section">
        <article className="quick-actions panel">
          <div className="section-title">
            <i className="fa-solid fa-bolt yellow-icon"></i>
            <h2>Quick Actions</h2>
            <i className="fa-solid fa-chevron-right arrow"></i>
          </div>
          <div className="actions-container">
            <button className="action-card" onClick={() => alert("Manage Parking selected")}>
              <span className="action-icon"><i className="fa-solid fa-car"></i></span>
              <span>Manage<br />Parking</span>
            </button>
            <button className="action-card" onClick={() => alert("Open Gate selected")}>
              <span className="action-icon"><i className="fa-solid fa-house"></i></span>
              <span>Open<br />Gate</span>
            </button>
            <button className="action-card" onClick={() => alert("Send Alert selected")}>
              <span className="action-icon red-icon"><i className="fa-solid fa-bell"></i></span>
              <span>Send<br />Alert</span>
            </button>
            <button className="action-card" onClick={() => alert("Irrigation selected")}>
              <span className="action-icon green-icon"><i className="fa-solid fa-seedling"></i></span>
              <span>Irrigation</span>
            </button>
          </div>
        </article>

        <article className="energy-card panel">
          <div className="section-title">
            <i className="fa-solid fa-bolt yellow-icon"></i>
            <h2>Energy Consumption</h2>
          </div>
          <div className="chart">
            {bars.map((bar, idx) => (
              <div
                key={idx}
                className={`bar ${bar.muted ? "muted" : ""}`}
                style={{ height: bar.h }}
              ></div>
            ))}
          </div>
        </article>
      </section>
    </Layout>
  );
}