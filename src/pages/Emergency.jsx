import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/emergency.css";

export default function Emergency() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [emergencies, setEmergencies] = useState([
    { id: 1, name: "Medical Emergency", status: "In Progress", statusClass: "progress", iconClass: "medical-icon" },
    { id: 2, name: "Smoke Alert", status: "Responding", statusClass: "responding", iconClass: "smoke-icon" },
  ]);

  const [newType, setNewType] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const handleAddEmergency = (e) => {
    e.preventDefault();
    if (!newType || !newLocation || !newDesc) return;
    setEmergencies([
      {
        id: Date.now(),
        name: newType,
        status: "Pending",
        statusClass: "pending",
        iconClass: "medical-icon",
      },
      ...emergencies,
    ]);
    setNewType("");
    setNewLocation("");
    setNewDesc("");
    setShowModal(false);
    alert("Emergency reported successfully!");
  };

  const toggleStatus = (id) => {
    const order = [
      { text: "Pending", cls: "pending" },
      { text: "Responding", cls: "responding" },
      { text: "Resolved", cls: "resolved" },
    ];
    setEmergencies(
      emergencies.map((item) => {
        if (item.id !== id) return item;
        const idx = order.findIndex((s) => s.cls === item.statusClass);
        const next = order[(idx + 1) % order.length];
        return { ...item, status: next.text, statusClass: next.cls };
      })
    );
  };

  const filtered = emergencies.filter((e) =>
    e.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <Layout searchQuery={searchQuery} setSearchQuery={setSearchQuery} searchPlaceholder="Search ...">
      <h1 className="page-title">Emergency</h1>

      <section className="emergency-content">
        <div className="emergency-stats">
          <div className="stat-card">
            <div className="stat-icon red-icon"><i className="fa-solid fa-plus"></i></div>
            <div className="stat-info">
              <h2>Traffic Emergency</h2>
              <span className="active-badge">Active</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue-icon"><i className="fa-solid fa-truck-medical"></i></div>
            <div className="stat-info">
              <h2>Ambulance on Duty</h2>
              <p>2</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue-icon"><i className="fa-solid fa-clock-rotate-left"></i></div>
            <div className="stat-info">
              <h2>AVG Response Time</h2>
              <span className="response-time">2 MIN</span>
            </div>
          </div>
        </div>

        <div className="emergency-bottom">
          <div className="ambulance-image">
            <img src="/images/ambulance.jpg" alt="Emergency Ambulance" />
          </div>

          <div className="recent-emergency">
            <div className="recent-header">
              <div className="recent-icon"><i className="fa-solid fa-tower-broadcast"></i></div>
              <h2>Recent Emergency</h2>
              <button
                type="button"
                onClick={() => setShowModal(true)}
                style={{
                  marginLeft: "auto", padding: "10px 16px", background: "#c93649",
                  color: "white", border: "none", borderRadius: "10px", fontWeight: "700", cursor: "pointer",
                }}
              >
                <i className="fa-solid fa-plus"></i> Report Emergency
              </button>
            </div>

            <div className="emergency-list">
              {filtered.map((item) => (
                <div className="emergency-item" key={item.id}>
                  <div className="emergency-name">
                    <i className={`fa-solid fa-triangle-exclamation ${item.iconClass}`}></i>
                    <span>{item.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleStatus(item.id)}
                    className={`status-badge ${item.statusClass}`}
                    style={{ border: "none", cursor: "pointer" }}
                  >
                    {item.status}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {showModal && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 9999, display: "flex",
            alignItems: "center", justifyContent: "center", background: "rgba(0,12,20,.75)",
          }}
        >
          <div
            style={{
              width: "100%", maxWidth: "460px", padding: "25px", background: "#002432",
              border: "1px solid rgba(70,190,220,.35)", borderRadius: "20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
              <h2>Report Emergency</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", color: "white", fontSize: "20px", cursor: "pointer" }}>✕</button>
            </div>
            <form onSubmit={handleAddEmergency} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <select value={newType} onChange={(e) => setNewType(e.target.value)} required style={{ padding: "12px", borderRadius: "10px", background: "#001520", color: "white", border: "1px solid #2b7a94" }}>
                <option value="">Select emergency type</option>
                <option value="Medical Emergency">Medical Emergency</option>
                <option value="Fire Emergency">Fire Emergency</option>
                <option value="Traffic Accident">Traffic Accident</option>
                <option value="Smoke Alert">Smoke Alert</option>
              </select>
              <input type="text" placeholder="Location" value={newLocation} onChange={(e) => setNewLocation(e.target.value)} required style={{ padding: "12px", borderRadius: "10px", background: "#001520", color: "white", border: "1px solid #2b7a94" }} />
              <textarea placeholder="Description..." value={newDesc} onChange={(e) => setNewDesc(e.target.value)} required style={{ padding: "12px", borderRadius: "10px", background: "#001520", color: "white", border: "1px solid #2b7a94", minHeight: "90px" }} />
              <button type="submit" style={{ padding: "12px", background: "#c93649", color: "white", border: "none", borderRadius: "10px", fontWeight: "700", cursor: "pointer" }}>Submit Emergency</button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}