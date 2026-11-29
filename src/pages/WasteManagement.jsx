import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/modules.css";

export default function WasteManagement() {
  const [wasteLevel, setWasteLevel] = useState(68);
  const [totalTons, setTotalTons] = useState(24);
  const [truckSent, setTruckSent] = useState(false);

  const handleSendTruck = () => {
    setTruckSent(true);
    setWasteLevel(15);
    setTotalTons((prev) => prev + 3);
    alert("Collection truck dispatched! Waste level dropping.");
  };

  return (
    <Layout searchPlaceholder="Search waste bins...">
      <h1 className="module-title">Waste Management</h1>

      <div className="module-grid">
        <div className="module-left">
          <div className="mod-card">
            <div className="mod-icon">
              <i className="fa-solid fa-trash-can"></i>
            </div>
            <div className="mod-info">
              <h3>Total collected Today</h3>
              <p className="white">{totalTons} Tons</p>
            </div>
          </div>

          <div className="module-stats-2">
            <div className="mod-card">
              <div className="mod-icon">
                <i className="fa-solid fa-dumpster"></i>
              </div>
              <div className="mod-info">
                <h3>Bins</h3>
                <p className="white">50</p>
              </div>
            </div>

            <div className="mod-card">
              <div className="mod-icon green">
                <i className="fa-solid fa-recycle"></i>
              </div>
              <div className="mod-info">
                <h3>Waste level</h3>
                <p style={{ color: wasteLevel > 50 ? "#f4d66b" : "#35c9ae" }}>
                  {wasteLevel}%
                </p>
              </div>
            </div>
          </div>

          <div className="mod-image-box">
            <img
              src="/images/waste-city.jpg"
              onError={(e) => (e.currentTarget.src = "/images/city-bg.jpeg")}
              alt="Smart Waste Recycling"
            />
          </div>

          <button type="button" className="mod-action-btn" onClick={handleSendTruck}>
            {truckSent ? "Truck Dispatched ✓" : "Send Truck"}
          </button>
        </div>

        <div className="mod-right-panel">
          <div className="mod-panel-header" style={{ justifyContent: "center" }}>
            <h2>Bin Status</h2>
          </div>

          <div className="gauge-wrapper">
            <div
              className="gauge-ring"
              style={{
                background: `conic-gradient(${
                  wasteLevel > 50 ? "#f4d66b" : "#35c9ae"
                } 0deg ${wasteLevel * 3.6}deg, #d7f0ff ${wasteLevel * 3.6}deg 360deg)`,
              }}
            >
              <div className="gauge-inner">
                <h3>{wasteLevel}%</h3>
              </div>
            </div>

            <span className="pill-badge slate">
              {wasteLevel > 75 ? "High" : wasteLevel > 40 ? "Medium" : "Low"}
            </span>
          </div>
        </div>
      </div>
    </Layout>
  );
}