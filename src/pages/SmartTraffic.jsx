import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import "../styles/traffic.css";

export default function SmartTraffic() {
  const [currentPhase, setCurrentPhase] = useState("green");
  const [currentTime, setCurrentTime] = useState(10);
  const [emergencyMode, setEmergencyMode] = useState(false);

  const phases = {
    green: {
      main: "green", secondary: "red",
      mainText: "Green", secondaryText: "RED",
      mainClass: "green-status", secondaryClass: "red-status",
      timerText: "Green", nextText: "Next : Yellow in 3 S",
    },
    yellow: {
      main: "yellow", secondary: "red",
      mainText: "Yellow", secondaryText: "RED",
      mainClass: "", secondaryClass: "red-status",
      timerText: "Yellow", nextText: "Next : Red",
    },
    secondaryGreen: {
      main: "red", secondary: "green",
      mainText: "RED", secondaryText: "Green",
      mainClass: "red-status", secondaryClass: "green-status",
      timerText: "Green", nextText: "Next : Yellow in 3 S",
    },
    secondaryYellow: {
      main: "red", secondary: "yellow",
      mainText: "RED", secondaryText: "Yellow",
      mainClass: "red-status", secondaryClass: "",
      timerText: "Yellow", nextText: "Next : Red",
    },
  };

  useEffect(() => {
    if (emergencyMode) return;

    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev <= 1) {
          const nextMap = {
            green: ["yellow", 3],
            yellow: ["secondaryGreen", 10],
            secondaryGreen: ["secondaryYellow", 3],
            secondaryYellow: ["green", 10],
          };
          const [nextP, nextT] = nextMap[currentPhase];
          setCurrentPhase(nextP);
          return nextT;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentPhase, emergencyMode]);

  const phase = phases[currentPhase];

  return (
    <Layout searchPlaceholder="Search traffic...">
      <h1 className="page-title">Smart Traffic</h1>

      <section className="traffic-cards">
        <article className="traffic-card">
          <h2>Main Road</h2>
          <div className="traffic-light">
            <div className={`light red ${(emergencyMode ? "red" : phase.main) === "red" ? "active" : ""}`}></div>
            <div className={`light yellow ${(emergencyMode ? "red" : phase.main) === "yellow" ? "active" : ""}`}></div>
            <div className={`light green ${(emergencyMode ? "red" : phase.main) === "green" ? "active" : ""}`}></div>
          </div>
          <div className={`road-status ${emergencyMode ? "red-status" : phase.mainClass}`}>
            {emergencyMode ? "STOP" : phase.mainText}
          </div>
        </article>

        <article className="traffic-card">
          <h2>Secondary Road</h2>
          <div className="traffic-light">
            <div className={`light red ${(emergencyMode ? "red" : phase.secondary) === "red" ? "active" : ""}`}></div>
            <div className={`light yellow ${(emergencyMode ? "red" : phase.secondary) === "yellow" ? "active" : ""}`}></div>
            <div className={`light green ${(emergencyMode ? "red" : phase.secondary) === "green" ? "active" : ""}`}></div>
          </div>
          <div className={`road-status ${emergencyMode ? "red-status" : phase.secondaryClass}`}>
            {emergencyMode ? "STOP" : phase.secondaryText}
          </div>
        </article>

        <article className="traffic-card timer-card">
          <h2>Timer Cycle</h2>
          <div className="timer-circle">
            <div className="timer-content">
              <h3>{emergencyMode ? "STOP" : `${currentTime}S`}</h3>
              <p>{emergencyMode ? "Emergency" : phase.timerText}</p>
            </div>
          </div>
          <div className="next-signal">
            {emergencyMode ? "Emergency Mode Activated" : phase.nextText}
          </div>
        </article>
      </section>

      <section className="emergency-mode">
        <div className="emergency-title">
          <i className="fa-solid fa-triangle-exclamation"></i>
          <span>Emergency Mode</span>
        </div>
        <label className="switch">
          <input
            type="checkbox"
            checked={emergencyMode}
            onChange={(e) => {
              setEmergencyMode(e.target.checked);
              if (!e.target.checked) {
                setCurrentPhase("green");
                setCurrentTime(10);
              }
            }}
          />
          <span className="slider"></span>
        </label>
      </section>
    </Layout>
  );
}