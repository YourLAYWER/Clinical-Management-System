
import React from "react";
import PatientTable from "./PatientTable";
import Logout from "./Logout";


function AssistantDashboard() {
  return (
    <div>
      <h1>Assistant Dashboard</h1>
      <PatientTable canEdit={true} canDelete={true} />
      <Logout/>
    </div>
  );
}

export default AssistantDashboard;


//////////////////////////////////////////////////////////////

