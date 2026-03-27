import React, { useState, useEffect } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function VisitTable() {
  const [visits, setVisits] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [searchType, setSearchType] = useState("name");
  const [searchValue, setSearchValue] = useState("");
  const [patientId, setPatientId] = useState("");
  const [newVisit, setNewVisit] = useState({
    visitDate: "",
    notes: "",
  });

  const token = localStorage.getItem("token"); // get JWT token

  // ---------------- FETCH VISITS ----------------
  const fetchVisits = async (patientId) => {
    try {
      const response = await axios.get(
        `https://localhost:7126/api/Visit?patientId=${patientId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setVisits(response.data);
    } catch (error) {
      console.error("Error fetching visits:", error);
      setVisits([]); // clear if not found
    }
  };

  // ---------------- SEARCH PATIENT ----------------
  const handleSearch = async () => {
    if (!searchValue.trim()) {
      // alert("Please enter a search value.");
      toast.error("Please enter a search value!");
      return;
    }

    try {
      const response = await axios.get(
        `https://localhost:7126/api/Patient/GetPatientBy${capitalize(
          searchType
        )}?${searchType}=${searchValue}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data && response.data.id) {
        setPatientId(response.data.id);
        // alert(`Patient found! ID: ${response.data.id}`);
        fetchVisits(response.data.id); // fetch their visits
      } else {
        alert("No patient found.");
      }
    } catch (error) {
      console.error("Error searching patient:", error);
      //alert("Error searching patient. Please check spelling or authentication.");
      toast.error('Error searching patient. Please check spelling or authentication.')
    }
  };

  // Helper: capitalize first letter for API endpoint
  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------------- ADD VISIT ----------------
  const handleAddVisit = async () => {
    if (!patientId) {
      // alert("Please search for a patient first.");
      toast.error("Please search for a patient first!");
      return;
    }

    try {
      await axios.post(
        "https://localhost:7126/api/Visit",
        {
          patientId: patientId,
          visitDate: newVisit.visitDate,
          notes: newVisit.notes,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // alert("Visit added successfully!");
      toast.success('Visit added successfully!')
      setShowModal(false);
      fetchVisits(patientId);
    } catch (error) {
      console.error("Error adding visit:", error);
      // alert("Failed to add visit. Check token or data.");
      toast.error('Failed to add visit. Check token or data.')
    }
  };

  // ---------------- DELETE VISIT ----------------
  const handleDeleteVisit = async (id) => {
    if (!window.confirm("Are you sure you want to delete this visit?")) return;

    try {
      await axios.delete(`https://localhost:7126/api/Visit?id=${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // alert("Visit deleted.");
      toast.success('Visit Deleted!')
      fetchVisits(patientId);
    } catch (error) {
      console.error("Error deleting visit:", error);
      // alert("Failed to delete visit.");
      toast.error('Failed to delete visit!')
    }
  };

  return (
    <div className="container mt-4">
      <h2>Patient Visits</h2>

      {/* ----------- SEARCH SECTION ----------- */}
      <div className="d-flex mb-3">
        <Form.Select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          className="me-2"
          style={{ width: "150px" }}
        >
          <option value="name">Name</option>
          <option value="surname">Surname</option>
          <option value="username">Username</option>
        </Form.Select>

        <Form.Control
          type="text"
          placeholder={`Enter ${searchType}`}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="me-2"
        />
        <Button variant="primary" onClick={handleSearch}>
          Search
        </Button>
      </div>

      {/* ----------- ADD VISIT BUTTON ----------- */}
      <Button
        variant="success"
        onClick={() => setShowModal(true)}
        disabled={!patientId}
      >
        Add Visit
      </Button>

      {/* ----------- VISIT TABLE ----------- */}
      <Table striped bordered hover className="mt-3">
        <thead>
          <tr>
            <th>Visit Date</th>
            <th>Notes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {visits.length > 0 ? (
            visits.map((visit) => (
              <tr key={visit.id}>
                <td>{new Date(visit.visitDate).toLocaleDateString()}</td>
                <td>{visit.notes}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDeleteVisit(visit.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No visits found
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* ----------- ADD VISIT MODAL ----------- */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Visit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="visitDate" className="mb-3">
              <Form.Label>Visit Date</Form.Label>
              <Form.Control
                type="date"
                value={newVisit.visitDate}
                onChange={(e) =>
                  setNewVisit({ ...newVisit, visitDate: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group controlId="notes" className="mb-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Enter visit notes"
                value={newVisit.notes}
                onChange={(e) =>
                  setNewVisit({ ...newVisit, notes: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddVisit}>
            Save Visit
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default VisitTable;
