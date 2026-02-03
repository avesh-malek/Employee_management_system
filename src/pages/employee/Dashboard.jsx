const Dashboard = () => {
  return (
    <div>
      <h3 className="mb-4 fw-bold">Employee Dashboard</h3>

      {/* Summary Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h6 className="text-muted">Present Days</h6>
              <h3 className="fw-bold text-success">22</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h6 className="text-muted">Absent Days</h6>
              <h3 className="fw-bold text-danger">2</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h6 className="text-muted">Leaves Taken</h6>
              <h3 className="fw-bold text-warning">4</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h6 className="text-muted">Salary</h6>
              <h3 className="fw-bold text-primary">₹50,000</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Info */}
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">My Profile</h5>
              <p className="text-muted mb-1">Name: Avesh Malek</p>
              <p className="text-muted mb-1">Department: IT</p>
              <p className="text-muted mb-0">Role: Developer</p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Quick Actions</h5>
              <button className="btn btn-outline-primary me-2">
                Apply Leave
              </button>
              <button className="btn btn-outline-secondary">
                View Attendance
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
