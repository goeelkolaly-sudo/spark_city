import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim().toLowerCase() === "admin" && password === "123456") {
      setError("");
      sessionStorage.setItem("welcomeToast", "true");
      navigate("/dashboard");
    } else {
      setError("Invalid User ID or Password! (Use: admin / 123456)");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="logo">
          <img src="/images/smart-city-shield-logo.png" alt="Smart City Logo" />
        </div>

        <h1>
          Admin <span>Login</span>
        </h1>

        {error && (
          <div
            style={{
              width: "100%",
              padding: "10px 12px",
              marginBottom: "14px",
              background: "rgba(233, 67, 80, 0.22)",
              border: "1px solid #e94350",
              borderRadius: "10px",
              color: "#ffb3b9",
              fontSize: "13px",
              fontWeight: "600",
            }}
          >
            <i className="fa-solid fa-circle-exclamation" style={{ marginRight: "6px" }}></i>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <i className="fa-regular fa-user"></i>
            <input
              type="text"
              placeholder="Email or User ID"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-box">
            <i className="fa-solid fa-lock"></i>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <i
              className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"} eye-icon`}
              onClick={() => setShowPassword(!showPassword)}
            ></i>
          </div>

          <div className="options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <a href="#forgot" onClick={(e) => e.preventDefault()}>
              Forget password ?
            </a>
          </div>

          <button type="submit" className="login-btn">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}