import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children, searchQuery, setSearchQuery, searchPlaceholder }) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(() => {
    return sessionStorage.getItem("welcomeToast") === "true";
  });
  const [fadeOut, setFadeOut] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!showWelcomeBanner) return;

    const fadeTimer = setTimeout(() => setFadeOut(true), 4200);
    const hideTimer = setTimeout(() => {
      setShowWelcomeBanner(false);
      sessionStorage.removeItem("welcomeToast");
    }, 4800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [showWelcomeBanner]);

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    navigate("/");
  };

  return (
    <>
      {/* SLEEK CENTERED WELCOME TOAST */}
      {showWelcomeBanner && (
        <div
          style={{
            position: "fixed",
            top: "18px",
            left: "0",
            right: "0",
            margin: "0 auto",
            width: "fit-content",
            maxWidth: "90vw",
            zIndex: 999999,
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "10px 22px",
            borderRadius: "999px",
            background: "rgba(0, 28, 42, 0.94)",
            border: "1px solid rgba(53, 201, 174, 0.65)",
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.55), 0 0 20px rgba(53, 201, 174, 0.18)",
            backdropFilter: "blur(14px)",
            pointerEvents: "none",
            opacity: fadeOut ? 0 : 1,
            transform: fadeOut ? "translateY(-14px)" : "translateY(0)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <span
            style={{
              width: "9px",
              height: "9px",
              borderRadius: "50%",
              background: "#35c9ae",
              boxShadow: "0 0 10px #35c9ae",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: "15px",
              fontWeight: "600",
              color: "#eef9fc",
              letterSpacing: "0.3px",
              whiteSpace: "nowrap",
            }}
          >
            Welcome back, <strong style={{ color: "#35c9ae" }}>Admin</strong>
          </span>
        </div>
      )}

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

        {/* LOGOUT MODAL */}
        {showLogoutModal && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99999,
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
    </>
  );
}