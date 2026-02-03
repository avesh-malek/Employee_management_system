import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Employees = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const dummy = [
      {
        employeeId: "EMP001",
        name: "Avesh Malek",
        department: "IT",
        designation: "Developer",
        status: "Active",
        profilePic: "https://via.placeholder.com/40",
      },
      {
        employeeId: "EMP002",
        name: "Rahul Sharma",
        department: "HR",
        designation: "HR Manager",
        status: "Active",
        profilePic: "https://via.placeholder.com/40",
      },
      {
        employeeId: "EMP003",
        name: "Priya Singh",
        department: "IT",
        designation: "Developer",
        status: "Inactive",
        profilePic: "https://via.placeholder.com/40",
      },
    ];

    setEmployees(dummy);
    localStorage.setItem("employees", JSON.stringify(dummy));
  }, []);

  const handleView = (id) => {
    navigate(`/admin/employee/${id}`);
  };

  return (
    <div>
      <h3 className="mb-4 fw-bold">Employee List</h3>

      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-bordered table-hover align-middle text-center">
            <thead className="table-light">
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr key={emp.employeeId}>
                  <td>{emp.employeeId}</td>
                  <td
                    className="text-start d-flex align-items-center"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleView(emp.employeeId)}
                  >
                    <img
                      src={emp.profilePic}
                      alt={emp.name}
                      className="rounded-circle me-2"
                      style={{ width: "40px", height: "40px", objectFit: "cover" }}
                    />
                    {emp.name}
                  </td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>
                    <span
                      className={`badge ${
                        emp.status === "Active" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-info me-1"
                      onClick={() => handleView(emp.employeeId)}
                    >
                      View
                    </button>
                    <button className="btn btn-sm btn-outline-primary me-1">
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Employees;
