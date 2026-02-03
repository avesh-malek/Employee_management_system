import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const role = localStorage.getItem("role");

  return (
    <>
          <Navbar />

      <div className="d-flex">
        <Sidebar  role={role}  />
        <div className="p-4 w-100 bg-light">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default App;
