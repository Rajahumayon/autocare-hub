function StatsCard({ title, value, icon }) {
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body p-4">

        <div className="d-flex justify-content-between align-items-center">

          <div>
            <p className="text-muted mb-2">
              {title}
            </p>

            <h2 className="fw-bold mb-0">
              {value}
            </h2>
          </div>

          <div
            className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: "55px",
              height: "55px",
              fontSize: "22px",
            }}
          >
            {icon}
          </div>

        </div>

      </div>
    </div>
  );
}

export default StatsCard;