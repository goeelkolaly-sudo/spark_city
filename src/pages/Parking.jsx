import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/modules.css";

export default function Parking() {
  const [exitGate, setExitGate] = useState(true);
  const [entryGate, setEntryGate] = useState(true);
  const [available, setAvailable] = useState(10);

  const logs = [
    { id: 1, time: "10:30 AM", plate: "A1234", type: "Entry", cls: "teal" },
    { id: 2, time: "10:00 AM", plate: "A8765", type: "Exit", cls: "red" },
  ];

  return (
    <Layout searchPlaceholder="Search plate number...">
      <h1 className="module-title">Parking</h1>

      <div className="module-grid">
        <div className="module-left">
          <div className="module-stats-2">
            <div className="mod-card">
              <div className="mod-icon">
                <i className="fa-solid fa-car"></i>
              </div>
              <div className="mod-info">
                <h3>Total Spaces</h3>
                <p className="white">30</p>
              </div>
            </div>

            <div className="mod-card">
              <div className="mod-icon">
                <i className="fa-solid fa-square-parking"></i>
              </div>
              <div className="mod-info">
                <h3>Available</h3>
                <p className="white">{available}</p>
              </div>
            </div>
          </div>

          <div className="module-stats-2">
            <div className="mod-card">
              <div className="mod-icon">
                <i className="fa-solid fa-clock-rotate-left"></i>
              </div>
              <div className="mod-info">
                <h3>AVG Cost</h3>
                <p>20 $</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div className="gate-card">
                <span style={{ fontSize: "15px" }}>Exit Gate</span>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={exitGate}
                    onChange={(e) => {
                      setExitGate(e.target.checked);
                      if (e.target.checked) setAvailable((p) => Math.min(30, p + 1));
                    }}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="gate-card">
                <span style={{ fontSize: "15px" }}>Entry Gate</span>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={entryGate}
                    onChange={(e) => {
                      setEntryGate(e.target.checked);
                      if (e.target.checked) setAvailable((p) => Math.max(0, p - 1));
                    }}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="mod-image-box">
            <img
              src="/images/parking-lot.jpg"
              onError={(e) => (e.currentTarget.src = "/images/city-bg.jpeg")}
              alt="Smart Parking Area"
            />
          </div>
        </div>

        <div className="mod-right-panel">
          <div className="mod-panel-header">
            <h2>Entry / Exit Log</h2>
          </div>

          <div className="mod-list">
            {logs.map((log) => (
              <div className="mod-list-row" key={log.id}>
                <span>{log.time}</span>
                <span style={{ color: "#83cbd5" }}>{log.plate}</span>
                <span className={`pill-badge ${log.cls}`} style={{ padding: "7px 26px", fontSize: "16px" }}>
                  {log.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}