import {
  FaCar,
  FaTools,
  FaCalendarCheck,
  FaDatabase,
  FaMobileAlt,
  FaShieldAlt,
} from "react-icons/fa";

function About() {
  return (
    <div>
      {/* Header */}
      <div className="text-center mb-5">
        <div
          className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
          style={{
            width: "80px",
            height: "80px",
            fontSize: "35px",
          }}
        >
          <FaCar />
        </div>

        <h1 className="fw-bold">
          AutoCare Hub
        </h1>

        <p className="text-muted fs-5">
          Vehicle Service Management System
        </p>
      </div>

      {/* About */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4 p-md-5">
          <h3 className="fw-bold mb-3">
            About AutoCare Hub
          </h3>

          <p className="text-muted">
            AutoCare Hub is a modern vehicle service management
            system designed to help service centers manage their
            vehicles, appointments, and service records in one
            convenient platform.
          </p>

          <p className="text-muted mb-0">
            The system provides an easy-to-use interface for
            registering vehicles, scheduling appointments,
            tracking service history, and monitoring important
            service statistics through the dashboard.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="mb-4">
        <h3 className="fw-bold mb-4">
          Key Features
        </h3>

        <div className="row g-4">

          {/* Feature 1 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <FaCar
                  size={30}
                  className="text-primary mb-3"
                />

                <h5 className="fw-bold">
                  Vehicle Management
                </h5>

                <p className="text-muted mb-0">
                  Add, edit, delete, and search registered
                  vehicles with important owner and vehicle
                  information.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <FaCalendarCheck
                  size={30}
                  className="text-primary mb-3"
                />

                <h5 className="fw-bold">
                  Appointment Management
                </h5>

                <p className="text-muted mb-0">
                  Schedule service appointments and update
                  their status from pending to completed.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <FaTools
                  size={30}
                  className="text-primary mb-3"
                />

                <h5 className="fw-bold">
                  Service History
                </h5>

                <p className="text-muted mb-0">
                  Maintain detailed records of previous
                  vehicle services, costs, mechanics, and notes.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <FaDatabase
                  size={30}
                  className="text-primary mb-3"
                />

                <h5 className="fw-bold">
                  Local Storage
                </h5>

                <p className="text-muted mb-0">
                  Data persistence is implemented using browser
                  Local Storage for front-end database simulation.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 5 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <FaMobileAlt
                  size={30}
                  className="text-primary mb-3"
                />

                <h5 className="fw-bold">
                  Responsive Design
                </h5>

                <p className="text-muted mb-0">
                  The interface is designed to work smoothly
                  across desktop, tablet, and mobile devices.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 6 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <FaShieldAlt
                  size={30}
                  className="text-primary mb-3"
                />

                <h5 className="fw-bold">
                  Simple & Organized
                </h5>

                <p className="text-muted mb-0">
                  A clean interface makes vehicle and service
                  management easier and more organized.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Technology */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4 p-md-5">

          <h3 className="fw-bold mb-4">
            Technologies Used
          </h3>

          <div className="d-flex flex-wrap gap-2">

            <span className="badge bg-primary fs-6 p-2">
              React.js
            </span>

            <span className="badge bg-dark fs-6 p-2">
              JavaScript
            </span>

            <span className="badge bg-info text-dark fs-6 p-2">
              Bootstrap 5
            </span>

            <span className="badge bg-secondary fs-6 p-2">
              React Router
            </span>

            <span className="badge bg-success fs-6 p-2">
              Local Storage
            </span>

            <span className="badge bg-danger fs-6 p-2">
              React Icons
            </span>

            <span className="badge bg-warning text-dark fs-6 p-2">
              Vite
            </span>

          </div>

        </div>
      </div>

      {/* Footer text */}
      <div className="text-center py-5">
        <p className="text-muted mb-0">
          AutoCare Hub — Vehicle Service Management System
        </p>
      </div>
    </div>
  );
}

export default About;