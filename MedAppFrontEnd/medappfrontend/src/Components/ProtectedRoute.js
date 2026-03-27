import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    alert("You must log in first!");
    return <Navigate to="/" />;
  }

  if (!allowedRoles.includes(role)) {
    alert("Access denied: insufficient permissions.");
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;

