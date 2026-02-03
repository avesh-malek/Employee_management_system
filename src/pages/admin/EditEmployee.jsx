import { useNavigate, useParams } from "react-router-dom";

const EditEmployee = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // EMP001

  return (
    <div>
      {/* Back Button */}
      <button
        className="btn btn-link mb-3"
        onClick={() => navigate("/admin/employees")}
      >
        ← Back to Employees
      </button>

      <h3 className="mb-1 fw-bold">Edit Employee</h3>
      <p className="text-muted mb-4">Employee ID: {id}</p>

      <div className="card shadow-sm">
        <div className="card-body">
          <form>
            <div className="row g-3">

              {/* Employee ID */}
              <div className="col-md-4">
                <label className="form-label">Employee ID</label>
                <input
                  type="text"
                  className="form-control"
                  value={id}
                  disabled
                />
              </div>

              {/* Name */}
              <div className="col-md-4">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" />
              </div>

              {/* Email */}
              <div className="col-md-4">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" />
              </div>

              {/* Phone */}
              <div className="col-md-4">
                <label className="form-label">Phone</label>
                <input type="tel" className="form-control" />
              </div>

              {/* Joining Date */}
              <div className="col-md-4">
                <label className="form-label">Joining Date</label>
                <input type="date" className="form-control" />
              </div>

              {/* Department */}
              <div className="col-md-4">
                <label className="form-label">Department</label>
                <input type="text" className="form-control" />
              </div>

              {/* Designation */}
              <div className="col-md-4">
                <label className="form-label">Designation</label>
                <input type="text" className="form-control" />
              </div>

              {/* Salary */}
              <div className="col-md-4">
                <label className="form-label">Salary</label>
                <input type="number" className="form-control" />
              </div>

              {/* Role */}
              <div className="col-md-4">
                <label className="form-label">Role</label>
                <select className="form-select">
                  <option>Employee</option>
                  <option>HR Manager</option>
                  <option>Admin</option>
                </select>
              </div>

              {/* Address */}
              <div className="col-md-8">
                <label className="form-label">Address</label>
                <textarea className="form-control" rows="2" />
              </div>

              {/* Profile Picture */}
              <div className="col-md-4">
                <label className="form-label">Profile Picture</label>
                <input type="file" className="form-control" />
              </div>

              {/* Actions */}
              <div className="col-12 text-end mt-3">
                <button
                  type="button"
                  className="btn btn-outline-secondary me-2"
                  onClick={() => navigate("/admin/employees")}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Update Employee
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditEmployee;
