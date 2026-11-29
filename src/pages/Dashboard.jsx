import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [gateOpen, setGateOpen] = useState(false);
  const navigate = useNavigate();

  const [alerts, setAlerts] = useState([
    { id: 1, text: "Traffic Heavy", type: "warning" },
    { id: 2, text: "Smoke Detected", type: "danger" },
  ]);

  const bars = [
    { h: 25, muted: false }, { h: 18, muted: false }, { h: 22, muted: false },
    { h: 35, muted: false }, { h: 38, muted: false }, { h: 45, muted: false },
    { h: 48, muted: false }, { h: 55, muted: false }, { h: 80, muted: false },
    { h: 100, muted: false }, { h: 88, muted: false }, { h: 65, muted: true },
    { h: 75, muted: true }, { h: 35, muted: true }, { h: 25, muted: true },
    { h: 22, muted: true }, { h: 18, muted: true }, { h: 15, muted: true },
  ];

  const handleSendAlert = () => {
    setAlerts([
      {
        id: Date.now(),
        text: "Emergency Broadcast Sent",
        type: "danger",
      },
      ...alerts,
    ]);
  };

  const handleToggleGate = () => {
    const nextState = !gateOpen;
    setGateOpen(nextState);
    setAlerts([
      {
        id: Date.now(),
        text: nextState ? "Main City Gate Opened" : "Main City Gate Closed",
        type: "warning",
      },
      ...alerts,
    ]);
  };

  const filteredAlerts = alerts.filter((a) =>
    a.text.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <Layout
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      searchPlaceholder="Search alerts..."
    >
      <h1 className="dashboard-title">Dashboard</h1>

      {/* STATISTICS */}
      <section className="statistics">
        <article className="stat-card" onClick={() => navigate("/traffic")} style={{ cursor: "pointer" }}>
          <div className="stat-icon">
            <i className="fa-solid fa-car"></i>
          </div>
          <div className="stat-info">
            <h3>Traffic Flow</h3>
            <p>92%</p>
          </div>
        </article>

        <article className="stat-card" onClick={() => navigate("/air-quality")} style={{ cursor: "pointer" }}>
          <div className="stat-icon">
            <i className="fa-solid fa-wind"></i>
          </div>
          <div className="stat-info">
            <h3>Air Quality</h3>
            <p>Good</p>
          </div>
        </article>

        <article className="stat-card" onClick={() => navigate("/waste")} style={{ cursor: "pointer" }}>
          <div className="stat-icon">
            <i className="fa-solid fa-recycle"></i>
          </div>
          <div className="stat-info">
            <h3>Waste Level</h3>
            <p className="yellow">68%</p>
          </div>
        </article>
      </section>

      {/* MIDDLE SECTION */}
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
            <i
              className="fa-solid fa-chevron-right arrow"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/emergency")}
            ></i>
          </div>
          <div className="alert-list" style={{ overflowY: "auto", maxHeight: "calc(100% - 38px)" }}>
            {filteredAlerts.map((alert) => (
              <div
                className="alert-item"
                key={alert.id}
                onClick={() => navigate("/emergency")}
                style={{ cursor: "pointer" }}
              >
                <i className={`fa-solid fa-triangle-exclamation ${alert.type}`}></i>
                <span>{alert.text}</span>
                <i className="fa-solid fa-chevron-right"></i>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* BOTTOM SECTION */}
      <section className="bottom-section">
        <article className="quick-actions panel">
          <div className="section-title">
            <i className="fa-solid fa-bolt yellow-icon"></i>
            <h2>Quick Actions</h2>
            <i className="fa-solid fa-chevron-right arrow"></i>
          </div>
          <div className="actions-container">
            <button className="action-card" onClick={() => navigate("/parking")}>
              <span className="action-icon"><i className="fa-solid fa-car"></i></span>
              <span>Manage<br />Parking</span>
            </button>

            <button
              className="action-card"
              onClick={handleToggleGate}
              style={{ borderColor: gateOpen ? "#35c9ae" : undefined }}
            >
              <span className="action-icon">
                <i className={`fa-solid ${gateOpen ? "fa-door-open" : "fa-house"}`}></i>
              </span>
              <span>{gateOpen ? "Gate" : "Open"}<br />{gateOpen ? "Opened ✓" : "Gate"}</span>
            </button>

            <button className="action-card" onClick={handleSendAlert}>
              <span className="action-icon red-icon"><i className="fa-solid fa-bell"></i></span>
              <span>Send<br />Alert</span>
            </button>

            <button className="action-card" onClick={() => navigate("/irrigation")}>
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
                style={{ height: `${bar.h}%` }}
              ></div>
            ))}
          </div>
        </article>
      </section>
    </Layout>
  );
}