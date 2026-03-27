
///////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////

import React, { useState, useEffect, Fragment } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";

const API_BASE = "https://localhost:7126";

const axiosInstance = axios.create({ baseURL: API_BASE });
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

function PatientTable({ canEdit, canDelete }) {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔍 Search states
  const [searchType, setSearchType] = useState("name");
  const [searchValue, setSearchValue] = useState("");

  // Modal + form state
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [formState, setFormState] = useState({
    id: null,
    name: "",
    surname: "",
    userName: "",
    gender: "",
    email: "",
    homeAddress: "",
    phoneNumber: "",
    hasMedicalAid: false,
    medicalAid: "",
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/api/Patient");
      setPatients(res.data || []);
      setFilteredPatients(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load patients");
    } finally {
      setLoading(false);
    }
  };

  // ----------- SEARCH FUNCTION -----------
  const handleSearch = () => {
    if (!searchValue.trim()) {
      setFilteredPatients(patients);
      return;
    }

    const term = searchValue.toLowerCase();

    const filtered = patients.filter((p) => {
      if (searchType === "name") return p.name.toLowerCase().includes(term);
      if (searchType === "surname") return p.surname.toLowerCase().includes(term);
      if (searchType === "username") return p.userName.toLowerCase().includes(term);
      return false;
    });

    setFilteredPatients(filtered);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      await axiosInstance.delete(`/api/Patient/${id}`);
      toast.success("Patient deleted");
      fetchPatients();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete patient");
    }
  };

  const openEditModal = (p) => {
    setFormState({ ...p, hasMedicalAid: !!p.hasMedicalAid });
    setShowEdit(true);
  };

  const handleSave = async () => {
    const payload = {
      ...formState,
      hasMedicalAid: !!formState.hasMedicalAid,
      medicalAid: formState.hasMedicalAid ? formState.medicalAid : "",
    };

    if (!payload.name || !payload.surname || !payload.userName || !payload.gender || !payload.email) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      if (showAdd) {
        await axiosInstance.post("/api/Patient", payload);
        toast.success("Patient added");
      } else if (showEdit) {
        await axiosInstance.put(`/api/Patient/${formState.id}`, payload);
        toast.success("Patient updated");
      }

      setShowAdd(false);
      setShowEdit(false);
      resetForm();
      fetchPatients();
    } catch (err) {
      console.error(err);
      toast.error("Operation failed");
    }
  };

  const resetForm = () => {
    setFormState({
      id: null,
      name: "",
      surname: "",
      userName: "",
      gender: "",
      email: "",
      homeAddress: "",
      phoneNumber: "",
      hasMedicalAid: false,
      medicalAid: "",
    });
  };

  return (
    <Fragment>
      <ToastContainer />
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Patients</h3>
          <div>
            {canEdit && (
              <Button variant="success" onClick={() => setShowAdd(true)} className="me-2">
                Add New
              </Button>
            )}
            <Button variant="secondary" onClick={fetchPatients}>
              Refresh
            </Button>
          </div>
        </div>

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

        {/* ----------- TABLE SECTION ----------- */}
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Surname</th>
              <th>Username</th>
              <th>Gender</th>
              <th>Email</th>
              <th>Home Address</th>
              <th>Phone</th>
              <th>Has Medical Aid</th>
              <th>Medical Aid</th>
              {(canEdit || canDelete) && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={11} className="text-center">
                  Loading...
                </td>
              </tr>
            ) : filteredPatients.length === 0 ? (
              <tr>
                <td colSpan={11} className="text-center">
                  No patients found
                </td>
              </tr>
            ) : (
              filteredPatients.map((p, idx) => (
                <tr key={p.id}>
                  <td>{idx + 1}</td>
                  <td>{p.name}</td>
                  <td>{p.surname}</td>
                  <td>{p.userName}</td>
                  <td>{p.gender}</td>
                  <td>{p.email}</td>
                  <td>{p.homeAddress}</td>
                  <td>{p.phoneNumber}</td>
                  <td>{p.hasMedicalAid ? "Yes" : "No"}</td>
                  <td>{p.medicalAid || "N/A"}</td>
                  {(canEdit || canDelete) && (
                    <td>
                      {canEdit && (
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => openEditModal(p)}
                        >
                          Edit
                        </Button>
                      )}{" "}
                      {canDelete && (
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDelete(p.id)}
                        >
                          Delete
                        </Button>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </Table>

        {/* ----------- ADD / EDIT MODAL ----------- */}
        <Modal
          show={showAdd || showEdit}
          onHide={() => {
            setShowAdd(false);
            setShowEdit(false);
          }}
        >
          <Modal.Header closeButton>
            <Modal.Title>{showAdd ? "Add New Patient" : "Edit Patient"}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {[
              "name",
              "surname",
              "userName",
              "email",
              "homeAddress",
              "phoneNumber",
            ].map((field) => (
              <Row className="mb-2" key={field}>
                <Col>
                  <Form.Control
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={formState[field]}
                    onChange={(e) =>
                      setFormState({ ...formState, [field]: e.target.value })
                    }
                  />
                </Col>
              </Row>
            ))}

            <Row className="mb-2">
              <Col>
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  value={formState.gender}
                  onChange={(e) =>
                    setFormState({ ...formState, gender: e.target.value })
                  }
                >
                  <option value="">-- Select Gender --</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </Form.Select>
              </Col>
            </Row>

            <Row className="mb-2">
              <Col>
                <Form.Label>Has Medical Aid?</Form.Label>
                <Form.Select
                  value={formState.hasMedicalAid ? "true" : "false"}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      hasMedicalAid: e.target.value === "true",
                      medicalAid: "",
                    })
                  }
                >
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </Form.Select>
              </Col>
            </Row>

            {formState.hasMedicalAid && (
              <Row className="mb-2">
                <Col>
                  <Form.Label>Select Medical Aid</Form.Label>
                  <Form.Select
                    value={formState.medicalAid}
                    onChange={(e) =>
                      setFormState({ ...formState, medicalAid: e.target.value })
                    }
                  >
                    <option value="">-- Select Medical Aid --</option>
                    <option value="Bonitas">Bonitas</option>
                    <option value="Discovery">Discovery</option>
                    <option value="Momentum">Momentum</option>
                  </Form.Select>
                </Col>
              </Row>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => {
                setShowAdd(false);
                setShowEdit(false);
              }}
            >
              Close
            </Button>
            <Button variant="primary" onClick={handleSave}>
              {showAdd ? "Save" : "Save Changes"}
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </Fragment>
  );
}

export default PatientTable;

