import { FaCar, FaBars } from "react-icons/fa";

function Navbar({ onMenuClick }) {
  return (
    <nav className="navbar navbar-dark bg-dark px-3 px-md-4 shadow-sm">

      <div className="container-fluid">

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <FaBars />
        </button>

        {/* Logo */}
        <a
          className="navbar-brand d-flex align-items-center fw-bold"
          href="/"
        >
          <span
            className="bg-primary rounded-3 d-flex align-items-center justify-content-center me-2"
            style={{
              width: "40px",
              height: "40px",
            }}
          >
            <FaCar />
          </span>

          <span>AutoCare Hub</span>
        </a>

        {/* Right Side */}
        <div className="navbar-right">

          <div className="navbar-info">
            <div className="text-white small fw-semibold">
              Vehicle Service Management
            </div>

            <div className="text-secondary small">
              Admin Panel
            </div>
          </div>

          <div className="user-avatar">
            A
          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;