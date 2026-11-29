import Layout from "../components/Layout";
import "../styles/modules.css";

export default function AirQuality() {
  return (
    <Layout searchPlaceholder="Search air sensors...">
      <h1 className="module-title">Air Quality</h1>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px", minHeight: 0 }}>
        <div className="module-stats-2" style={{ flex: "0 0 265px" }}>
          <div className="mod-right-panel">
            <div className="gauge-wrapper" style={{ gap: "16px" }}>
              <div
                className="gauge-ring"
                style={{
                  width: "165px",
                  height: "165px",
                  background: "conic-gradient(#13a98d 0deg 260deg, rgba(255,255,255,0.12) 260deg 360deg)",
                }}
              >
                <div className="gauge-inner">
                  <h3 style={{ fontSize: "28px" }}>Good</h3>
                  <p>AQI 42</p>
                </div>
              </div>
              <span className="pill-badge teal">Healthy Air</span>
            </div>
          </div>

          <div className="mod-right-panel" style={{ padding: "18px 22px", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ color: "#83cbd5", fontSize: "18px" }}>Air Quality Trend (8AM - 12AM)</h3>
              <span style={{ color: "#35c9ae", fontWeight: "700" }}>Peak: 10AM</span>
            </div>
            <svg viewBox="0 0 400 130" style={{ width: "100%", height: "145px", overflow: "visible" }}>
              <defs>
                <linearGradient id="airGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#35c9ae" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#35c9ae" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M 10 105 Q 60 95, 95 65 T 180 45 T 260 85 T 385 50 L 385 120 L 10 120 Z"
                fill="url(#airGrad)"
              />
              <path
                d="M 10 105 Q 60 95, 95 65 T 180 45 T 260 85 T 385 50"
                fill="none"
                stroke="#d5faff"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="180" cy="45" r="7" fill="#002333" stroke="#ffffff" strokeWidth="3" />
            </svg>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#83cbd5", fontSize: "13px" }}>
              <span>8AM</span>
              <span>9AM</span>
              <span style={{ color: "#fff", fontWeight: "700" }}>10AM</span>
              <span>11AM</span>
              <span>12AM</span>
            </div>
          </div>
        </div>

        <div className="mod-image-box" style={{ flex: 1 }}>
          <img
            src="/images/air-quality-city.jpg"
            onError={(e) => (e.currentTarget.src = "/images/city-bg.jpeg")}
            alt="Clean Green City"
          />
        </div>
      </div>
    </Layout>
  );
}