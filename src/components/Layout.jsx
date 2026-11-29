import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children, searchQuery, setSearchQuery, searchPlaceholder }) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem("welcomeToast") === "true") {
      setShowWelcomeBanner(true);
      sessionStorage.removeItem("welcomeToast");
      const timer = setTimeout(() => setShowWelcomeBanner(false), 3500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <Sidebar onLogoutClick={() => setShowLogoutModal(true)} />

      <main className="main-content">
        <Topbar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          placeholder={searchPlaceholder}
        />
        {children}
      </main>

      {/* WELCOME ADMIN TOAST */}
      {showWelcomeBanner && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px 24px",
            background: "rgba(0, 35, 52, 0.96)",
            border: "1px solid #35c9ae",
            borderRadius: "30px",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(12px)",
          }}
        >
          <i className="fa-solid fa-shield-check" style={{ color: "#35c9ae", fontSize: "20px" }}></i>
          <span style={{ fontSize: "16px", fontWeight: "700", color: "#f4fbff" }}>
            Welcome back, <span style={{ color: "#35c9ae" }}>Admin</span>!
          </span>
        </div>
      )}

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0, 15, 25, 0.75)",
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "400px",
              padding: "35px 30px",
              background: "rgba(0, 35, 50, 0.95)",
              border: "1px solid rgba(100, 220, 255, 0.25)",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow: "0 15px 40px rgba(0,0,0,0.45)",
            }}
          >
            <img
              src="/images/spark-city-logo.png"
              alt="Spark City"
              style={{ width: "130px", marginBottom: "15px" }}
            />
            <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>Log out</h2>
            <p style={{ color: "#c6e0e8", fontSize: "15px", marginBottom: "25px" }}>
              Are you sure you want to Log out?
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button
                onClick={handleConfirmLogout}
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  border: "none",
                  background: "#1d6b85",
                  color: "white",
                  fontSize: "16px",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                Log out
              </button>
              <button
                onClick={() => setShowLogoutModal(false)}
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  border: "1px solid rgba(100, 220, 255, 0.3)",
                  background: "rgba(29, 107, 133, 0.35)",
                  color: "white",
                  fontSize: "16px",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}