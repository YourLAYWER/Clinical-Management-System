

/////////////////

import React, { useState } from "react";
import PatientTable from "./PatientTable";
import VisitTable from "./VisitTable";
import Logout from "./Logout";
import Button from "react-bootstrap/Button";

function DoctorDashboard() {
  const [view, setView] = useState("patients"); // default view

  const handleViewChange = (option) => {
    setView(option);
  };

  return (
    <div className="container mt-4">
      <h1>Doctor Dashboard</h1>
      <h3>Welcome Doctor!</h3>

      <div className="d-flex gap-3 mb-3">
        <Button
          variant={view === "patients" ? "primary" : "outline-primary"}
          onClick={() => handleViewChange("patients")}
        >
          View Patients
        </Button>
        <Button
          variant={view === "visits" ? "primary" : "outline-primary"}
          onClick={() => handleViewChange("visits")}
        >
          View Visits
        </Button>
      </div>

      <div>
        {view === "patients" && <PatientTable />}
        {view === "visits" && <VisitTable />}
      </div>

      <Logout />
    </div>
  );
}

export default DoctorDashboard; 

//////////////////////////////////////////////////////////
// My Edit/////////////////////////////

