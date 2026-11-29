import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Topbar({ searchQuery, setSearchQuery, placeholder = "Search ..." }) {
  const [localQuery, setLocalQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAdminCard, setShowAdminCard] = useState(false);
  const [showWelcome, setShowWelcome] = useState(() => {
    return sessionStorage.getItem("spark_welcomed") !== "true";
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!showWelcome) return;
    const timer = setTimeout(() => {
      setShowWelcome(false);
      sessionStorage.setItem("spark_welcomed", "true");
    }, 3000);
    return () => clearTimeout(timer);
  }, [showWelcome]);

  const query = searchQuery !== undefined ? searchQuery : localQuery;
  const handleInput = (val) => {
    if (setSearchQuery) setSearchQuery(val);
    setLocalQuery(val);
    setShowDropdown(true);
  };

  const quickRoutes = [
    { label: "Dashboard Overview", path: "/dashboard", icon: "fa-solid fa-house", tag: "Page" },
    { label: "Reports & Incidents", path: "/reports", icon: "fa-solid fa-bullhorn", tag: "Page" },
    { label: "Smart Traffic Lights", path: "/traffic", icon: "fa-solid fa-car", tag: "System" },
    { label: "Emergency & Ambulance", path: "/emergency", icon: "fa-solid fa-plus", tag: "System" },
    { label: "Waste Management & Bins", path: "/waste", icon: "fa-solid fa-trash-can", tag: "System" },
    { label: "Air Quality & AQI", path: "/air-quality", icon: "fa-solid fa-wind", tag: "Sensor" },
    { label: "Parking Spaces & Gates", path: "/parking", icon: "fa-solid fa-square-parking", tag: "System" },
    { label: "Smart Irrigation Zones", path: "/irrigation", icon: "fa-solid fa-droplet", tag: "System" },
  ];

  const filteredResults = quickRoutes.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      {/* 3-SECOND WELCOME TOAST */}
      {showWelcome && (
        <div className="welcome-toast">
          <div className="welcome-toast-icon">
            <i className="fa-solid fa-shield-halved"></i>
          </div>
          <div className="welcome-toast-text">
            <h4>Welcome back, Admin</h4>
            <p>Spark City Control Center is online & ready</p>
          </div>
          <div className="welcome-toast-progress"></div>
        </div>
      )}

      <header className="topbar" style={{ position: "relative" }}>
        {/* SEARCH BOX + DROPDOWN */}
        <div style={{ position: "relative", flex: "0 1 450px", maxWidth: "55%", minWidth: "220px" }}>
          <label className="search-box" style={{ width: "100%", maxWidth: "100%" }}>
            <i className="fa-solid fa-magnifying-glass"></i>
            <input
              type="text"
              value={query}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 180)}
              onChange={(e) => handleInput(e.target.value)}
              placeholder={placeholder}
            />
            {query && (
              <i
                className="fa-solid fa-xmark"
                style={{ cursor: "pointer", fontSize: "15px" }}
                onClick={() => handleInput("")}
              ></i>
            )}
          </label>

          {showDropdown && query.trim() !== "" && (
            <div
              style={{
                position: "absolute",
                top: "54px",
                left: 0,
                right: 0,
                zIndex: 999,
                background: "rgba(0, 32, 48, 0.97)",
                border: "1px solid rgba(65, 174, 204, 0.55)",
                borderRadius: "16px",
                padding: "8px",
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.45)",
                backdropFilter: "blur(14px)",
              }}
            >
              {filteredResults.length > 0 ? (
                filteredResults.map((item) => (
                  <div
                    key={item.path}
                    onMouseDown={() => {
                      navigate(item.path);
                      handleInput("");
                      setShowDropdown(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "10px 14px",
                      borderRadius: "10px",
                      cursor: "pointer",
                      color: "#f4fbff",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#1d6b85")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <i className={item.icon} style={{ color: "#83cbd5", width: "20px", textAlign: "center" }}></i>
                    <span style={{ flex: 1, fontSize: "15px", fontWeight: "600" }}>{item.label}</span>
                    <span
                      style={{
                        fontSize: "11px",
                        padding: "3px 9px",
                        borderRadius: "20px",
                        background: "rgba(53, 201, 174, 0.2)",
                        color: "#35c9ae",
                        fontWeight: "700",
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                ))
              ) : (
                <div style={{ padding: "12px", textAlign: "center", color: "#b8cbd2", fontSize: "14px" }}>
                  No matching sections found
                </div>
              )}
            </div>
          )}
        </div>

        {/* CLEAN ADMIN TRIGGER & CARD */}
        <div style={{ position: "relative", marginLeft: "auto" }}>
          <div
            className="admin-info"
            onClick={() => setShowAdminCard(!showAdminCard)}
            style={{ cursor: "pointer", userSelect: "none" }}
          >
            <i className="fa-regular fa-circle-user"></i>
            <span>Admin</span>
          </div>

          {showAdminCard && (
            <div
              style={{
                position: "absolute",
                top: "54px",
                right: 0,
                width: "265px",
                zIndex: 999,
                background: "rgba(0, 34, 50, 0.97)",
                border: "1px solid rgba(100, 220, 255, 0.35)",
                borderRadius: "18px",
                padding: "18px",
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.45)",
                backdropFilter: "blur(14px)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingBottom: "12px", borderBottom: "1px solid rgba(120, 220, 240, 0.25)" }}>
                <i className="fa-regular fa-circle-user" style={{ fontSize: "38px", color: "#80cbd7" }}></i>
                <div>
                  <h4 style={{ fontSize: "16px", color: "#fff" }}>Admin</h4>
                  <span style={{ fontSize: "12px", color: "#35c9ae", fontWeight: "700" }}>● System Administrator</span>
                </div>
              </div>

              <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px", color: "#c6e0e8" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>User ID:</span>
                  <strong style={{ color: "#fff" }}>admin</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>City Status:</span>
                  <strong style={{ color: "#35c9ae" }}>Online (92%)</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}