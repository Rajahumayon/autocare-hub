import { useEffect, useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaCalendarAlt,
  FaClock,
} from "react-icons/fa";

function Appointments() {
  // Load vehicles
  const [vehicles] = useState(() => {
    try {
      const savedVehicles = localStorage.getItem("vehicles");
      return savedVehicles ? JSON.parse(savedVehicles) : [];
    } catch (error) {
      console.error("Error loading vehicles:", error);
      return [];
    }
  });

  // Load appointments
  const [appointments, setAppointments] = useState(() => {
    try {
      const savedAppointments =
        localStorage.getItem("appointments");

      return savedAppointments
        ? JSON.parse(savedAppointments)
        : [];
    } catch (error) {
      console.error("Error loading appointments:", error);
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [formData, setFormData] = useState({
    vehicleId: "",
    service: "",
    date: "",
    time: "",
    status: "Pending",
    notes: "",
  });

  // Save appointments to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );
  }, [appointments]);

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      vehicleId: "",
      service: "",
      date: "",
      time: "",
      status: "Pending",
      notes: "",
    });

    setShowForm(false);
    setEditingId(null);
  };

  // Add / Update appointment
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.vehicleId ||
      !formData.service ||
      !formData.date ||
      !formData.time
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    const selectedVehicle = vehicles.find(
      (vehicle) =>
        String(vehicle.id) === String(formData.vehicleId)
    );

    if (!selectedVehicle) {
      alert("Please select a valid vehicle.");
      return;
    }

    // Update
    if (editingId !== null) {
      setAppointments((previousAppointments) =>
        previousAppointments.map((appointment) =>
          appointment.id === editingId
            ? {
                ...appointment,
                ...formData,
                vehicle: selectedVehicle,
              }
            : appointment
        )
      );

      alert("Appointment updated successfully!");

      resetForm();
      return;
    }

    // Add
    const newAppointment = {
      id: Date.now(),
      ...formData,
      vehicle: selectedVehicle,
      createdAt: new Date().toISOString(),
    };

    setAppointments((previousAppointments) => [
      ...previousAppointments,
      newAppointment,
    ]);

    alert("Appointment booked successfully!");

    resetForm();
  };

  // Edit appointment
  const editAppointment = (appointment) => {
    setFormData({
      vehicleId: appointment.vehicleId || "",
      service: appointment.service || "",
      date: appointment.date || "",
      time: appointment.time || "",
      status: appointment.status || "Pending",
      notes: appointment.notes || "",
    });

    setEditingId(appointment.id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete appointment
  const deleteAppointment = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmDelete) {
      return;
    }

    setAppointments((previousAppointments) =>
      previousAppointments.filter(
        (appointment) => appointment.id !== id
      )
    );
  };

  // Update appointment status
  const updateStatus = (id, newStatus) => {
    setAppointments((previousAppointments) =>
      previousAppointments.map((appointment) =>
        appointment.id === id
          ? {
              ...appointment,
              status: newStatus,
            }
          : appointment
      )
    );
  };

  // Search and filter
  const filteredAppointments = appointments.filter(
    (appointment) => {
      const searchText = search.toLowerCase().trim();

      const vehicle = appointment.vehicle;

      const matchesSearch =
        appointment.service
          ?.toLowerCase()
          .includes(searchText) ||
        vehicle?.ownerName
          ?.toLowerCase()
          .includes(searchText) ||
        vehicle?.make
          ?.toLowerCase()
          .includes(searchText) ||
        vehicle?.model
          ?.toLowerCase()
          .includes(searchText) ||
        vehicle?.registration
          ?.toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        appointment.status === statusFilter;

      return matchesSearch && matchesStatus;
    }
  );

  // Status badge
  const getStatusClass = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-primary";

      case "Completed":
        return "bg-success";

      case "Cancelled":
        return "bg-danger";

      default:
        return "bg-warning text-dark";
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            Appointments
          </h2>

          <p className="text-muted mb-0">
            Manage vehicle service appointments
          </p>
        </div>

        <button
          className="btn btn-primary d-flex align-items-center gap-2"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <FaPlus />
          <span>Book Appointment</span>
        </button>
      </div>

      {/* Appointment Form */}
      {showForm && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white p-4">
            <h5 className="fw-bold mb-0">
              {editingId !== null
                ? "Edit Appointment"
                : "Book New Appointment"}
            </h5>
          </div>

          <div className="card-body p-4">
            {vehicles.length === 0 ? (
              <div className="alert alert-warning">
                No vehicles are registered yet. Please add a
                vehicle first from the Vehicles page.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  {/* Vehicle */}
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold">
                      Select Vehicle *
                    </label>

                    <select
                      className="form-select"
                      name="vehicleId"
                      value={formData.vehicleId}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select a vehicle
                      </option>

                      {vehicles.map((vehicle) => (
                        <option
                          key={vehicle.id}
                          value={vehicle.id}
                        >
                          {vehicle.make} {vehicle.model} -{" "}
                          {vehicle.registration}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Service */}
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold">
                      Service *
                    </label>

                    <select
                      className="form-select"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select service
                      </option>

                      <option value="Oil Change">
                        Oil Change
                      </option>

                      <option value="Brake Service">
                        Brake Service
                      </option>

                      <option value="Engine Repair">
                        Engine Repair
                      </option>

                      <option value="Tire Service">
                        Tire Service
                      </option>

                      <option value="Battery Replacement">
                        Battery Replacement
                      </option>

                      <option value="AC Service">
                        AC Service
                      </option>

                      <option value="General Inspection">
                        General Inspection
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>

                  {/* Date */}
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold">
                      Appointment Date *
                    </label>

                    <input
                      type="date"
                      className="form-control"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Time */}
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold">
                      Appointment Time *
                    </label>

                    <input
                      type="time"
                      className="form-control"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Status */}
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold">
                      Status
                    </label>

                    <select
                      className="form-select"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Pending">
                        Pending
                      </option>

                      <option value="Confirmed">
                        Confirmed
                      </option>

                      <option value="Completed">
                        Completed
                      </option>

                      <option value="Cancelled">
                        Cancelled
                      </option>
                    </select>
                  </div>

                  {/* Notes */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Notes
                    </label>

                    <textarea
                      className="form-control"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Additional information..."
                    ></textarea>
                  </div>
                </div>

                {/* Buttons */}
                <div className="mt-4 d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    {editingId !== null
                      ? "Update Appointment"
                      : "Book Appointment"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Search & Filter */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">

            <div className="col-12 col-md-8">
              <div className="input-group">
                <span className="input-group-text">
                  <FaSearch />
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search appointments..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />
              </div>
            </div>

            <div className="col-12 col-md-4">
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
              >
                <option value="All">
                  All Statuses
                </option>

                <option value="Pending">
                  Pending
                </option>

                <option value="Confirmed">
                  Confirmed
                </option>

                <option value="Completed">
                  Completed
                </option>

                <option value="Cancelled">
                  Cancelled
                </option>
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* Appointments */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white p-4 d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">
            All Appointments
          </h5>

          <span className="badge bg-primary">
            {filteredAppointments.length}
          </span>
        </div>

        <div className="card-body">
          {filteredAppointments.length === 0 ? (
            <div className="text-center py-5">
              <FaCalendarAlt
                size={50}
                className="text-muted mb-3"
              />

              <h5 className="fw-semibold">
                No Appointments Found
              </h5>

              <p className="text-muted">
                Book an appointment to get started.
              </p>
            </div>
          ) : (
            <div className="row g-4">

              {filteredAppointments
                .slice()
                .reverse()
                .map((appointment) => {
                  const vehicle = appointment.vehicle;

                  return (
                    <div
                      className="col-12 col-lg-6"
                      key={appointment.id}
                    >
                      <div className="card h-100 border shadow-sm">
                        <div className="card-body">

                          {/* Header */}
                          <div className="d-flex justify-content-between align-items-start mb-3">

                            <div>
                              <h5 className="fw-bold mb-1">
                                {appointment.service}
                              </h5>

                              <p className="text-muted mb-0">
                                {vehicle?.make}{" "}
                                {vehicle?.model}
                              </p>
                            </div>

                            <span
                              className={`badge ${getStatusClass(
                                appointment.status
                              )}`}
                            >
                              {appointment.status}
                            </span>

                          </div>

                          <hr />

                          {/* Details */}
                          <div className="mb-2">
                            <strong>Owner:</strong>{" "}
                            {vehicle?.ownerName ||
                              "Unknown"}
                          </div>

                          <div className="mb-2">
                            <strong>Registration:</strong>{" "}
                            {vehicle?.registration ||
                              "N/A"}
                          </div>

                          <div className="d-flex gap-4 mb-2">
                            <span>
                              <FaCalendarAlt className="me-2 text-primary" />
                              {appointment.date}
                            </span>

                            <span>
                              <FaClock className="me-2 text-primary" />
                              {appointment.time}
                            </span>
                          </div>

                          {appointment.notes && (
                            <div className="bg-light rounded p-3 my-3">
                              <small className="text-muted">
                                <strong>Notes:</strong>{" "}
                                {appointment.notes}
                              </small>
                            </div>
                          )}

                          <hr />

                          {/* Status */}
                          <div className="mb-3">
                            <label className="form-label small fw-semibold">
                              Update Status
                            </label>

                            <select
                              className="form-select form-select-sm"
                              value={appointment.status}
                              onChange={(e) =>
                                updateStatus(
                                  appointment.id,
                                  e.target.value
                                )
                              }
                            >
                              <option value="Pending">
                                Pending
                              </option>

                              <option value="Confirmed">
                                Confirmed
                              </option>

                              <option value="Completed">
                                Completed
                              </option>

                              <option value="Cancelled">
                                Cancelled
                              </option>
                            </select>
                          </div>

                          {/* Buttons */}
                          <div className="d-flex gap-2">

                            <button
                              className="btn btn-outline-primary btn-sm flex-grow-1"
                              onClick={() =>
                                editAppointment(
                                  appointment
                                )
                              }
                            >
                              <FaEdit className="me-1" />
                              Edit
                            </button>

                            <button
                              className="btn btn-outline-danger btn-sm flex-grow-1"
                              onClick={() =>
                                deleteAppointment(
                                  appointment.id
                                )
                              }
                            >
                              <FaTrash className="me-1" />
                              Delete
                            </button>

                          </div>

                        </div>
                      </div>
                    </div>
                  );
                })}

            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Appointments;