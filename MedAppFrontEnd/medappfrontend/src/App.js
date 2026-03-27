
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './Components/Login';
import Signup from './Components/Signup';
import AdminDashboard from './Components/AdminDashboard';
import AssistantDashboard from './Components/AssistantDashboard';
import DoctorDashboard from './Components/DoctorDashboard';
import ProtectedRoute from './Components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Medical Practice System</h1>
        <nav>
          <Link to="/">Login</Link> |{" "}
          <Link to="/signup">Signup</Link> |{" "}
          <Link to="/admin-dashboard">Admin</Link> |{" "}
          <Link to="/assistant-dashboard">Assistant</Link> |{" "}
          <Link to="/doctor-dashboard">Doctor</Link>
        </nav>
        <hr />

        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected routes */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/assistant-dashboard"
            element={
              <ProtectedRoute allowedRoles={["Assistant"]}>
                <AssistantDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/doctor-dashboard"
            element={
              <ProtectedRoute allowedRoles={["Doctor"]}>
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


