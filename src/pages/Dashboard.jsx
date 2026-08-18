import { useEffect, useState } from "react";
import {
  FaCar,
  FaCalendarAlt,
  FaTools,
  FaClock,
  FaPlus,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import StatsCard from "../components/StatsCard";

function Dashboard() {
  const [vehicles, setVehicles] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const savedVehicles =
      JSON.parse(localStorage.getItem("vehicles")) || [];

    const savedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    setVehicles(savedVehicles);
    setAppointments(savedAppointments);
  }, []);

  const totalVehicles = vehicles.length;

  const totalAppointments = appointments.length;

  const completedAppointments = appointments.filter(
    (appointment) =>
      appointment.status?.toLowerCase() === "completed"
  ).length;

  const pendingAppointments = appointments.filter(
    (appointment) =>
      appointment.status?.toLowerCase() === "pending"
  ).length;

  return (
    <div>

      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Dashboard</h2>
          <p className="text-muted mb-0">
            Welcome to AutoCare Hub
          </p>
        </div>

        <Link
          to="/vehicles"
          className="btn btn-primary d-flex align-items-center gap-2"
        >
          <FaPlus />
          Add Vehicle
        </Link>
      </div>

      {/* Statistics */}
      <div className="row g-4 mb-4">

        <div className="col-12 col-sm-6 col-lg-3">
          <StatsCard
            title="Total Vehicles"
            value={totalVehicles}
            icon={<FaCar />}
          />
        </div>

        <div className="col-12 col-sm-6 col-lg-3">
          <StatsCard
            title="Appointments"
            value={totalAppointments}
            icon={<FaCalendarAlt />}
          />
        </div>

        <div className="col-12 col-sm-6 col-lg-3">
          <StatsCard
            title="Completed Services"
            value={completedAppointments}
            icon={<FaTools />}
          />
        </div>

        <div className="col-12 col-sm-6 col-lg-3">
          <StatsCard
            title="Pending"
            value={pendingAppointments}
            icon={<FaClock />}
          />
        </div>

      </div>

      {/* Dashboard Sections */}
      <div className="row g-4">

        {/* Recent Vehicles */}
        <div className="col-12 col-lg-6">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">
                Recent Vehicles
              </h5>
            </div>

            <div className="card-body">

              {vehicles.length === 0 ? (

                <div className="text-center py-5">
                  <FaCar
                    size={40}
                    className="text-muted mb-3"
                  />

                  <p className="text-muted">
                    No vehicles added yet.
                  </p>

                  <Link
                    to="/vehicles"
                    className="btn btn-outline-primary"
                  >
                    Add Your First Vehicle
                  </Link>
                </div>

              ) : (

                <div className="list-group list-group-flush">

                  {vehicles.slice(-5).reverse().map((vehicle) => (

                    <div
                      key={vehicle.id}
                      className="list-group-item px-0 d-flex justify-content-between align-items-center"
                    >

                      <div>
                        <h6 className="mb-1 fw-semibold">
                          {vehicle.make} {vehicle.model}
                        </h6>

                        <small className="text-muted">
                          {vehicle.registration ||
                            vehicle.plateNumber ||
                            "No registration"}
                        </small>
                      </div>

                      <span className="badge bg-primary">
                        {vehicle.year || "N/A"}
                      </span>

                    </div>

                  ))}

                </div>

              )}

            </div>
          </div>

        </div>

        {/* Upcoming Appointments */}
        <div className="col-12 col-lg-6">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">
                Upcoming Appointments
              </h5>
            </div>

            <div className="card-body">

              {appointments.length === 0 ? (

                <div className="text-center py-5">

                  <FaCalendarAlt
                    size={40}
                    className="text-muted mb-3"
                  />

                  <p className="text-muted">
                    No appointments scheduled.
                  </p>

                  <Link
                    to="/appointments"
                    className="btn btn-outline-primary"
                  >
                    Book Appointment
                  </Link>

                </div>

              ) : (

                <div className="list-group list-group-flush">

                  {appointments.slice(-5).reverse().map(
                    (appointment) => (

                      <div
                        key={appointment.id}
                        className="list-group-item px-0"
                      >

                        <div className="d-flex justify-content-between">

                          <div>

                            <h6 className="fw-semibold mb-1">
                              {appointment.service ||
                                "Vehicle Service"}
                            </h6>

                            <small className="text-muted">
                              {appointment.date ||
                                "No date"}
                            </small>

                          </div>

                          <span
                            className={`badge ${
                              appointment.status
                                ?.toLowerCase() === "completed"
                                ? "bg-success"
                                : "bg-warning text-dark"
                            }`}
                          >
                            {appointment.status ||
                              "Pending"}
                          </span>

                        </div>

                      </div>

                    )
                  )}

                </div>

              )}

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;