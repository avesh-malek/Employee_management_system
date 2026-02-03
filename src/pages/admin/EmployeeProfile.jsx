import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const EmployeeProfile = () => {
  const { id } = useParams(); // Get employeeId from URL
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const employees = JSON.parse(localStorage.getItem("employees") || "[]");
    const emp = employees.find((e) => e.employeeId === id);
    setEmployee(emp);
  }, [id]);

  if (!employee) {
    return <p>Loading employee details...</p>;
  }

  return (
    <div>
      <h3 className="mb-4 fw-bold">Employee Profile</h3>

      <div className="card shadow-sm mb-4">
        <div className="card-body d-flex flex-column align-items-center text-center">
          <img
            src={employee.profilePic}
            alt={employee.name}
            className="rounded-circle mb-3"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />
          <h5 className="fw-bold">{employee.name}</h5>
          <p className="text-muted">
            {employee.designation} - {employee.department}
          </p>
        </div>
      </div>

      {/* Personal & Job Info */}
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="mb-3 fw-bold">Personal Information</h5>
              <p><strong>Email:</strong> {employee.email || "N/A"}</p>
              <p><strong>Phone:</strong> {employee.phone || "N/A"}</p>
              <p><strong>Address:</strong> {employee.address || "N/A"}</p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="mb-3 fw-bold">Job Information</h5>
              <p><strong>Employee ID:</strong> {employee.employeeId}</p>
              <p><strong>Department:</strong> {employee.department}</p>
              <p><strong>Designation:</strong> {employee.designation}</p>
              <p><strong>Role:</strong> {employee.role || "Employee"}</p>
              <p><strong>Salary:</strong> ₹{employee.salary || "N/A"}</p>
              <p><strong>Joining Date:</strong> {employee.joiningDate || "N/A"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
