import { NavLink } from "react-router-dom";

export default function Sidebar({ onLogoutClick }) {
  const navItems = [
    { path: "/dashboard", icon: "fa-solid fa-house", label: "Dashboard" },
    { path: "/reports", icon: "fa-solid fa-bullhorn", label: "Reports" },
    { path: "/traffic", icon: "fa-solid fa-car", label: "Smart Traffic" },
    { path: "/emergency", icon: "fa-solid fa-plus", label: "Emergency" },
    { path: "/waste", icon: "fa-solid fa-trash-can", label: "Waste Management" },
    { path: "/air-quality", icon: "fa-solid fa-wind", label: "Air Quality" },
    { path: "/parking", icon: "fa-solid fa-square-parking", label: "Parking" },
    { path: "/irrigation", icon: "fa-solid fa-droplet", label: "Smart Irrigation" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src="/images/spark-city-logo.png" alt="Spark City" />
      </div>

      <nav className="sidebar-menu">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}
          >
            <i className={item.icon}></i>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <button type="button" className="logout" onClick={onLogoutClick}>
        <i className="fa-solid fa-power-off"></i>
        <span>Log out</span>
      </button>
    </aside>
  );
}