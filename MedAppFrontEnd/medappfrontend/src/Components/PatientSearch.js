import React, { useState } from "react";
import axios from "axios";
import { Form, Button, ListGroup } from "react-bootstrap";

function PatientSearch({ onSelectPatient }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("Name");
  const [patients, setPatients] = useState([]);

  const handleSearch = async () => {
    try {
      let url = `/api/Patient/GetPatientBy${searchType}?${searchType.toLowerCase()}=${searchTerm}`;
      const response = await axios.get(url);
      setPatients(response.data ? [response.data] : []);
    } catch (error) {
      console.error("Error searching patient:", error);
      setPatients([]);
    }
  };

  return (
    <div className="mb-3">
      <Form className="d-flex mb-2" onSubmit={(e) => e.preventDefault()}>
        <Form.Control
          type="text"
          placeholder={`Search by ${searchType}`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="me-2"
        />
        <Form.Select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          className="me-2"
        >
          <option value="Name">Name</option>
          <option value="Surname">Surname</option>
          <option value="Username">Username</option>
        </Form.Select>
        <Button variant="primary" onClick={handleSearch}>
          Search
        </Button>
      </Form>

      {patients.length > 0 && (
        <ListGroup>
          {patients.map((p) => (
            <ListGroup.Item
              key={p.id}
              action
              onClick={() => onSelectPatient(p)}
            >
              {p.name} {p.surname} ({p.userName})
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
}

export default PatientSearch;
