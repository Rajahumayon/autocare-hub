import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaCar,
  FaCalendarAlt,
  FaHistory,
  FaInfoCircle,
  FaTimes,
} from "react-icons/fa";

function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`sidebar ${
        isOpen ? "sidebar-open" : ""
      }`}
    >

      {/* Mobile Close Button */}
      <div className="sidebar-mobile-header">
        <strong>MENU</strong>

        <button
          className="sidebar-close-btn"
          onClick={onClose}
        >
          <FaTimes />
        </button>
      </div>

      {/* Sidebar Header */}
      <div className="sidebar-title">
        MAIN MENU
      </div>

      {/* Navigation */}
      <nav className="sidebar-menu">

        <NavLink
          to="/"
          className="sidebar-link"
          onClick={onClose}
        >
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/vehicles"
          className="sidebar-link"
          onClick={onClose}
        >
          <FaCar />
          <span>Vehicles</span>
        </NavLink>

        <NavLink
          to="/appointments"
          className="sidebar-link"
          onClick={onClose}
        >
          <FaCalendarAlt />
          <span>Appointments</span>
        </NavLink>

        <NavLink
          to="/service-history"
          className="sidebar-link"
          onClick={onClose}
        >
          <FaHistory />
          <span>Service History</span>
        </NavLink>

        <div className="sidebar-divider"></div>

        <NavLink
          to="/about"
          className="sidebar-link"
          onClick={onClose}
        >
          <FaInfoCircle />
          <span>About</span>
        </NavLink>

      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <small>AutoCare Hub</small>
        <small>v1.0.0</small>
      </div>

    </aside>
  );
}

export default Sidebar;