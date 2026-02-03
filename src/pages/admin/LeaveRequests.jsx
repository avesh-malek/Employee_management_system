import React, { useState, useEffect } from "react";

const LeaveRequests = () => {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    // Dummy leave requests with description
    const dummyLeaves = [
      {
        id: 1,
        employeeId: "EMP001",
        name: "Avesh Malek",
        leaveType: "Sick",
        fromDate: "2026-02-01",
        toDate: "2026-02-03",
        description: "Fever and cold, unable to attend office",
        status: "Pending",
      },
      {
        id: 2,
        employeeId: "EMP002",
        name: "Rahul Sharma",
        leaveType: "Casual",
        fromDate: "2026-02-05",
        toDate: "2026-02-05",
        description: "Personal errands",
        status: "Pending",
      },
      {
        id: 3,
        employeeId: "EMP003",
        name: "Priya Singh",
        leaveType: "Sick",
        fromDate: "2026-02-02",
        toDate: "2026-02-04",
        description: "Migraines, working from home",
        status: "Approved",
      },
    ];

    setLeaves(dummyLeaves);
  }, []);

  // Approve / Reject leave
  const handleAction = (id, action) => {
    setLeaves((prev) =>
      prev.map((leave) =>
        leave.id === id ? { ...leave, status: action } : leave
      )
    );
  };

  return (
    <div>
      <h3 className="mb-4 fw-bold">Leave Requests</h3>

      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-bordered table-hover align-middle text-center">
            <thead className="table-light">
              <tr>
                <th>Employee</th>
                <th>Type</th>
                <th>From</th>
                <th>To</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {leaves.map((leave) => (
                <tr key={leave.id}>
                  <td>{leave.name}</td>
                  <td>{leave.leaveType}</td>
                  <td>{leave.fromDate}</td>
                  <td>{leave.toDate}</td>
                  <td>{leave.description}</td>
                  <td>
                    {leave.status === "Pending" && (
                      <span className="badge bg-warning">{leave.status}</span>
                    )}
                    {leave.status === "Approved" && (
                      <span className="badge bg-success">{leave.status}</span>
                    )}
                    {leave.status === "Rejected" && (
                      <span className="badge bg-danger">{leave.status}</span>
                    )}
                  </td>
                  <td>
                    {leave.status === "Pending" ? (
                      <>
                        <button
                          className="btn btn-sm btn-success me-1"
                          onClick={() => handleAction(leave.id, "Approved")}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleAction(leave.id, "Rejected")}
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span>-</span>
                    )}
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

export default LeaveRequests;
