import { NavLink } from "react-router-dom";
import "../../styles/layout/Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Agro System</h2>

      <nav className="sidebar-nav">
        <NavLink to="/" end className="sidebar-link">
          Dashboard
        </NavLink>

        <NavLink to="/devices" className="sidebar-link">
          Devices
        </NavLink>

        <NavLink to="/crops" className="sidebar-link">
          Crops
        </NavLink>

        <NavLink to="/disease" className="sidebar-link">
          Disease
        </NavLink>

        <NavLink to="/notifications" className="sidebar-link">
          Notifications
        </NavLink>

        <NavLink to="/services" className="sidebar-link">
          Services
        </NavLink>
      </nav>
    </aside>
  );
}
