import { useEffect, useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaCar,
} from "react-icons/fa";

function Vehicles() {
  // Load vehicles from Local Storage when the component starts
  const [vehicles, setVehicles] = useState(() => {
    try {
      const savedVehicles = localStorage.getItem("vehicles");
      return savedVehicles ? JSON.parse(savedVehicles) : [];
    } catch (error) {
      console.error("Error loading vehicles:", error);
      return [];
    }
  });

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    ownerName: "",
    make: "",
    model: "",
    year: "",
    registration: "",
    phone: "",
  });

  // Save vehicles to Local Storage whenever vehicles change
  useEffect(() => {
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
  }, [vehicles]);

  // Handle form input changes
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
      ownerName: "",
      make: "",
      model: "",
      year: "",
      registration: "",
      phone: "",
    });

    setShowForm(false);
    setEditingId(null);
  };

  // Add or update vehicle
  const handleSubmit = (e) => {
    e.preventDefault();

    // Required field validation
    if (
      !formData.ownerName.trim() ||
      !formData.make.trim() ||
      !formData.model.trim() ||
      !formData.registration.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    // Update existing vehicle
    if (editingId !== null) {
      setVehicles((previousVehicles) =>
        previousVehicles.map((vehicle) =>
          vehicle.id === editingId
            ? {
                ...vehicle,
                ...formData,
              }
            : vehicle
        )
      );

      alert("Vehicle updated successfully!");

      resetForm();
      return;
    }

    // Add new vehicle
    const newVehicle = {
      id: Date.now(),
      ownerName: formData.ownerName.trim(),
      make: formData.make.trim(),
      model: formData.model.trim(),
      year: formData.year,
      registration: formData.registration.trim(),
      phone: formData.phone.trim(),
    };

    setVehicles((previousVehicles) => [
      ...previousVehicles,
      newVehicle,
    ]);

    alert("Vehicle added successfully!");

    resetForm();
  };

  // Edit vehicle
  const editVehicle = (vehicle) => {
    setFormData({
      ownerName: vehicle.ownerName || "",
      make: vehicle.make || "",
      model: vehicle.model || "",
      year: vehicle.year || "",
      registration: vehicle.registration || "",
      phone: vehicle.phone || "",
    });

    setEditingId(vehicle.id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete vehicle
  const deleteVehicle = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vehicle?"
    );

    if (!confirmDelete) {
      return;
    }

    setVehicles((previousVehicles) =>
      previousVehicles.filter(
        (vehicle) => vehicle.id !== id
      )
    );
  };

  // Search vehicles
  const filteredVehicles = vehicles.filter((vehicle) => {
    const searchText = search.toLowerCase().trim();

    return (
      vehicle.ownerName
        ?.toLowerCase()
        .includes(searchText) ||
      vehicle.make
        ?.toLowerCase()
        .includes(searchText) ||
      vehicle.model
        ?.toLowerCase()
        .includes(searchText) ||
      vehicle.registration
        ?.toLowerCase()
        .includes(searchText) ||
      vehicle.phone
        ?.toLowerCase()
        .includes(searchText)
    );
  });

  return (
    <div>
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            Vehicles
          </h2>

          <p className="text-muted mb-0">
            Manage all registered vehicles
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
          <span>Add Vehicle</span>
        </button>
      </div>

      {/* Add / Edit Vehicle Form */}
      {showForm && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white p-4">
            <h5 className="fw-bold mb-0">
              {editingId !== null
                ? "Edit Vehicle"
                : "Add New Vehicle"}
            </h5>
          </div>

          <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                {/* Owner Name */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Owner Name *
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="ownerName"
                    value={formData.ownerName}
                    onChange={handleChange}
                    placeholder="Enter owner name"
                  />
                </div>

                {/* Phone */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="03XX-XXXXXXX"
                  />
                </div>

                {/* Make */}
                <div className="col-12 col-md-4">
                  <label className="form-label fw-semibold">
                    Vehicle Make *
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="make"
                    value={formData.make}
                    onChange={handleChange}
                    placeholder="Toyota"
                  />
                </div>

                {/* Model */}
                <div className="col-12 col-md-4">
                  <label className="form-label fw-semibold">
                    Model *
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    placeholder="Corolla"
                  />
                </div>

                {/* Year */}
                <div className="col-12 col-md-4">
                  <label className="form-label fw-semibold">
                    Year
                  </label>

                  <input
                    type="number"
                    className="form-control"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    placeholder="2024"
                    min="1900"
                    max="2100"
                  />
                </div>

                {/* Registration */}
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Registration Number *
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="registration"
                    value={formData.registration}
                    onChange={handleChange}
                    placeholder="ABC-123"
                  />
                </div>
              </div>

              {/* Form Buttons */}
              <div className="mt-4 d-flex gap-2">
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  {editingId !== null
                    ? "Update Vehicle"
                    : "Save Vehicle"}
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
          </div>
        </div>
      )}

      {/* Search */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="input-group">
            <span className="input-group-text">
              <FaSearch />
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Search by owner, make, model, registration or phone..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>
        </div>
      </div>

      {/* Vehicle List */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white p-4 d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">
            Registered Vehicles
          </h5>

          <span className="badge bg-primary">
            {filteredVehicles.length}
          </span>
        </div>

        <div className="card-body">
          {filteredVehicles.length === 0 ? (
            <div className="text-center py-5">
              <FaCar
                size={50}
                className="text-muted mb-3"
              />

              <h5 className="fw-semibold">
                {search
                  ? "No Vehicles Found"
                  : "No Vehicles Added"}
              </h5>

              <p className="text-muted mb-3">
                {search
                  ? "Try a different search."
                  : "Add a vehicle to get started."}
              </p>

              {!search && (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    resetForm();
                    setShowForm(true);
                  }}
                >
                  <FaPlus className="me-2" />
                  Add Vehicle
                </button>
              )}
            </div>
          ) : (
            <div className="row g-4">
              {filteredVehicles.map((vehicle) => (
                <div
                  className="col-12 col-md-6 col-xl-4"
                  key={vehicle.id}
                >
                  <div className="card h-100 border shadow-sm">
                    <div className="card-body">

                      {/* Vehicle Header */}
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="fw-bold mb-2">
                            {vehicle.make}{" "}
                            {vehicle.model}
                          </h5>

                          <span className="badge bg-secondary">
                            {vehicle.year || "Year N/A"}
                          </span>
                        </div>

                        <FaCar
                          size={30}
                          className="text-primary"
                        />
                      </div>

                      <hr />

                      {/* Vehicle Details */}
                      <p className="mb-2">
                        <strong>Owner:</strong>{" "}
                        {vehicle.ownerName}
                      </p>

                      <p className="mb-2">
                        <strong>Registration:</strong>{" "}
                        {vehicle.registration}
                      </p>

                      <p className="mb-3">
                        <strong>Phone:</strong>{" "}
                        {vehicle.phone || "N/A"}
                      </p>

                      {/* Buttons */}
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-outline-primary btn-sm flex-grow-1"
                          onClick={() =>
                            editVehicle(vehicle)
                          }
                        >
                          <FaEdit className="me-1" />
                          Edit
                        </button>

                        <button
                          className="btn btn-outline-danger btn-sm flex-grow-1"
                          onClick={() =>
                            deleteVehicle(vehicle.id)
                          }
                        >
                          <FaTrash className="me-1" />
                          Delete
                        </button>
                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Vehicles;