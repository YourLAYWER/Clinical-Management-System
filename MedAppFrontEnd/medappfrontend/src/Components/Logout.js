
import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear(); // remove token + role
    navigate("/"); // go back to login page
  };

  return (
    <div className="text-end m-3">
      <button
        onClick={handleLogout}
        className="btn btn-outline-danger"
      >
        Logout
      </button>
    </div>
  );
}

export default LogoutButton;
