import { useEffect, useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaHistory,
  FaCar,
} from "react-icons/fa";

function ServiceHistory() {
  const [vehicles] = useState(() => {
    try {
      const savedVehicles = localStorage.getItem("vehicles");
      return savedVehicles ? JSON.parse(savedVehicles) : [];
    } catch (error) {
      console.error("Error loading vehicles:", error);
      return [];
    }
  });

  const [services, setServices] = useState(() => {
    try {
      const savedServices =
        localStorage.getItem("serviceHistory");

      return savedServices
        ? JSON.parse(savedServices)
        : [];
    } catch (error) {
      console.error("Error loading service history:", error);
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    vehicleId: "",
    serviceType: "",
    date: "",
    cost: "",
    mechanic: "",
    notes: "",
  });

  // Save service history
  useEffect(() => {
    localStorage.setItem(
      "serviceHistory",
      JSON.stringify(services)
    );
  }, [services]);

  // Handle form input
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
      serviceType: "",
      date: "",
      cost: "",
      mechanic: "",
      notes: "",
    });

    setShowForm(false);
    setEditingId(null);
  };

  // Add / Update service
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.vehicleId ||
      !formData.serviceType ||
      !formData.date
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

    if (editingId !== null) {
      setServices((previousServices) =>
        previousServices.map((service) =>
          service.id === editingId
            ? {
                ...service,
                ...formData,
                vehicle: selectedVehicle,
              }
            : service
        )
      );

      alert("Service record updated successfully!");

      resetForm();
      return;
    }

    const newService = {
      id: Date.now(),
      ...formData,
      vehicle: selectedVehicle,
      createdAt: new Date().toISOString(),
    };

    setServices((previousServices) => [
      ...previousServices,
      newService,
    ]);

    alert("Service record added successfully!");

    resetForm();
  };

  // Edit service
  const editService = (service) => {
    setFormData({
      vehicleId: service.vehicleId || "",
      serviceType: service.serviceType || "",
      date: service.date || "",
      cost: service.cost || "",
      mechanic: service.mechanic || "",
      notes: service.notes || "",
    });

    setEditingId(service.id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete service
  const deleteService = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service record?"
    );

    if (!confirmDelete) {
      return;
    }

    setServices((previousServices) =>
      previousServices.filter(
        (service) => service.id !== id
      )
    );
  };

  // Search
  const filteredServices = services.filter((service) => {
    const searchText = search.toLowerCase().trim();
    const vehicle = service.vehicle;

    return (
      service.serviceType
        ?.toLowerCase()
        .includes(searchText) ||
      service.mechanic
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
        .includes(searchText)
    );
  });

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            Service History
          </h2>

          <p className="text-muted mb-0">
            Track completed vehicle services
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
          <span>Add Service</span>
        </button>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white p-4">
            <h5 className="fw-bold mb-0">
              {editingId !== null
                ? "Edit Service Record"
                : "Add Service Record"}
            </h5>
          </div>

          <div className="card-body p-4">
            {vehicles.length === 0 ? (
              <div className="alert alert-warning">
                No vehicles are registered yet. Please add a
                vehicle first.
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

                  {/* Service Type */}
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold">
                      Service Type *
                    </label>

                    <select
                      className="form-select"
                      name="serviceType"
                      value={formData.serviceType}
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
                  <div className="col-12 col-md-4">
                    <label className="form-label fw-semibold">
                      Service Date *
                    </label>

                    <input
                      type="date"
                      className="form-control"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Cost */}
                  <div className="col-12 col-md-4">
                    <label className="form-label fw-semibold">
                      Service Cost
                    </label>

                    <input
                      type="number"
                      className="form-control"
                      name="cost"
                      value={formData.cost}
                      onChange={handleChange}
                      placeholder="5000"
                      min="0"
                    />
                  </div>

                  {/* Mechanic */}
                  <div className="col-12 col-md-4">
                    <label className="form-label fw-semibold">
                      Mechanic
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="mechanic"
                      value={formData.mechanic}
                      onChange={handleChange}
                      placeholder="Mechanic name"
                    />
                  </div>

                  {/* Notes */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Service Notes
                    </label>

                    <textarea
                      className="form-control"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Describe the work performed..."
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
                      ? "Update Record"
                      : "Save Record"}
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
              placeholder="Search by vehicle, owner, service or mechanic..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>
        </div>
      </div>

      {/* Service Records */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white p-4 d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">
            Service Records
          </h5>

          <span className="badge bg-primary">
            {filteredServices.length}
          </span>
        </div>

        <div className="card-body">
          {filteredServices.length === 0 ? (
            <div className="text-center py-5">
              <FaHistory
                size={50}
                className="text-muted mb-3"
              />

              <h5 className="fw-semibold">
                No Service Records Found
              </h5>

              <p className="text-muted">
                Add a service record to get started.
              </p>
            </div>
          ) : (
            <div className="row g-4">
              {filteredServices
                .slice()
                .reverse()
                .map((service) => {
                  const vehicle = service.vehicle;

                  return (
                    <div
                      className="col-12 col-lg-6"
                      key={service.id}
                    >
                      <div className="card h-100 border shadow-sm">
                        <div className="card-body">

                          {/* Header */}
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                              <h5 className="fw-bold mb-1">
                                {service.serviceType}
                              </h5>

                              <p className="text-muted mb-0">
                                {vehicle?.make}{" "}
                                {vehicle?.model}
                              </p>
                            </div>

                            <FaHistory
                              size={28}
                              className="text-primary"
                            />
                          </div>

                          <hr />

                          {/* Vehicle */}
                          <p className="mb-2">
                            <strong>Owner:</strong>{" "}
                            {vehicle?.ownerName ||
                              "Unknown"}
                          </p>

                          <p className="mb-2">
                            <strong>Registration:</strong>{" "}
                            {vehicle?.registration ||
                              "N/A"}
                          </p>

                          <p className="mb-2">
                            <strong>Date:</strong>{" "}
                            {service.date}
                          </p>

                          <p className="mb-2">
                            <strong>Mechanic:</strong>{" "}
                            {service.mechanic || "N/A"}
                          </p>

                          <p className="mb-3">
                            <strong>Cost:</strong>{" "}
                            {service.cost
                              ? `PKR ${service.cost}`
                              : "N/A"}
                          </p>

                          {/* Notes */}
                          {service.notes && (
                            <div className="bg-light rounded p-3 mb-3">
                              <small className="text-muted">
                                <strong>Notes:</strong>{" "}
                                {service.notes}
                              </small>
                            </div>
                          )}

                          <hr />

                          {/* Buttons */}
                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-outline-primary btn-sm flex-grow-1"
                              onClick={() =>
                                editService(service)
                              }
                            >
                              <FaEdit className="me-1" />
                              Edit
                            </button>

                            <button
                              className="btn btn-outline-danger btn-sm flex-grow-1"
                              onClick={() =>
                                deleteService(service.id)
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

export default ServiceHistory;