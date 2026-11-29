import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/modules.css";

export default function SmartIrrigation() {
  const [zones, setZones] = useState([
    { id: 1, name: "Zone A- Park Area", active: true },
    { id: 2, name: "Zone B- Park Area", active: true },
    { id: 3, name: "Zone C- Park Area", active: false },
  ]);

  const toggleZone = (id) => {
    setZones(zones.map((z) => (z.id === id ? { ...z, active: !z.active } : z)));
  };

  const anyActive = zones.some((z) => z.active);

  return (
    <Layout searchPlaceholder="Search irrigation zones...">
      <h1 className="module-title">Smart Irrigation</h1>

      <div className="module-grid">
        <div className="module-left">
          <div className="module-stats-2">
            <div className="mod-card">
              <div className="mod-icon green">
                <i className="fa-solid fa-seedling"></i>
              </div>
              <div className="mod-info">
                <h3>Soil moisture</h3>
                <p className="white">45%</p>
              </div>
            </div>

            <div className="mod-card">
              <div className="mod-icon green">
                <i className="fa-solid fa-droplet"></i>
              </div>
              <div className="mod-info">
                <h3>Water Usage Today</h3>
                <p className="white">320 L/day</p>
              </div>
            </div>
          </div>

          <div className="module-stats-2">
            <div className="mod-card">
              <div className="mod-icon">
                <i className="fa-solid fa-faucet-drip"></i>
              </div>
              <div className="mod-info">
                <h3>Pump</h3>
                <p style={{ color: anyActive ? "#35c9ae" : "#e94350" }}>
                  {anyActive ? "Active" : "Off"}
                </p>
              </div>
            </div>

            <div className="mod-card">
              <div className="mod-icon">
                <i className="fa-solid fa-clock-rotate-left"></i>
              </div>
              <div className="mod-info">
                <h3>Next Cycle</h3>
                <p>IN 1h 20m</p>
              </div>
            </div>
          </div>

          <div className="mod-image-box">
            <img
              src="/images/irrigation-park.jpg"
              onError={(e) => (e.currentTarget.src = "/images/city-bg.jpeg")}
              alt="Smart Park Irrigation"
            />
          </div>
        </div>

        <div className="mod-right-panel">
          <div className="mod-panel-header">
            <i className="fa-solid fa-droplet"></i>
            <h2>Irrigation zones</h2>
          </div>

          <div className="mod-list">
            {zones.map((zone) => (
              <div className="mod-list-row" key={zone.id}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <i
                    className="fa-solid fa-droplet"
                    style={{ color: zone.active ? "#35c9ae" : "#e94350", fontSize: "22px" }}
                  ></i>
                  <span>{zone.name}</span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleZone(zone.id)}
                  className={`pill-badge ${zone.active ? "teal" : "red"}`}
                  style={{ minWidth: "110px", padding: "8px 20px", fontSize: "16px" }}
                >
                  {zone.active ? "Active" : "Off"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}