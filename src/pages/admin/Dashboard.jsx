const Dashboard = () => {
  return (
    <div>
      <h3 className="mb-4 fw-bold">Admin Dashboard</h3>

      {/* Summary Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h6 className="text-muted">Total Employees</h6>
              <h3 className="fw-bold text-primary">50</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h6 className="text-muted">Pending Leaves</h6>
              <h3 className="fw-bold text-warning">5</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h6 className="text-muted">Total Attendance</h6>
              <h3 className="fw-bold text-success">48</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h6 className="text-muted">Payroll</h6>
              <h3 className="fw-bold text-danger">₹25,00,000</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h5 className="card-title mb-3">Manage Employees</h5>
              <button className="btn btn-outline-primary me-2">
                Add Employee
              </button>
              <button className="btn btn-outline-secondary">
                View Employees
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h5 className="card-title mb-3">Manage Leaves</h5>
              <button className="btn btn-outline-warning me-2">
                View Leave Requests
              </button>
              <button className="btn btn-outline-success">
                Approve All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
