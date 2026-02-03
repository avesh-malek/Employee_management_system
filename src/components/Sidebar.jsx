import { Link } from "react-router-dom";

const Sidebar = ({ role }) => {
  return (
    <div
      className="bg-dark text-light d-flex flex-column align-items-center pt-4"
      style={{ width: "240px", minHeight: "100vh" }}
    >
      {/* Sidebar Title */}

      {/* ADMIN MENU */}
      {role === "admin" && (
        <ul className="nav flex-column w-100 px-3 gap-2 text-center">
          <li className="nav-item">
            <Link
              className="nav-link text-light rounded py-2 bg-secondary"
              to="/admin/dashboard"
            >
              Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link
              className="nav-link text-light rounded py-2"
              to="/admin/employees"
            >
              Employees
            </Link>
          </li>
          <li className="nav-item">
            <Link
              className="nav-link text-light rounded py-2"
              to="/admin/add-employee"
            >
              Add Employee
            </Link>
            <Link
              className="nav-link text-light rounded py-2"
              to="/admin/leave-requests"
            >
              Leave requests
            </Link>
            <Link
              className="nav-link text-light rounded py-2"
              to="/admin/announcements"
            >
              Announcements
            </Link>
            <Link className="nav-link text-light rounded py-2" to="/admin/hr">
              HR Management
            </Link>
          </li>
        </ul>
      )}

      {/* EMPLOYEE MENU */}
      {role === "employee" && (
        <ul className="nav flex-column w-100 px-3 gap-2 text-center">
          <li className="nav-item">
            <Link
              className="nav-link text-light rounded py-2 bg-secondary"
              to="/employee/dashboard"
            >
              Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link
              className="nav-link text-light rounded py-2"
              to="/employee/profile"
            >
              Profile
            </Link>
          </li>
          <li className="nav-item">
            <Link
              className="nav-link text-light rounded py-2"
              to="/employee/attendance"
            >
              Attendance
            </Link>
          </li>
          <li className="nav-item">
            <Link
              className="nav-link text-light rounded py-2"
              to="/employee/leave"
            >
              Leave
            </Link>
            <Link
              className="nav-link text-light rounded py-2"
              to="/employee/announcements"
            >
              Announcements
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Sidebar;
