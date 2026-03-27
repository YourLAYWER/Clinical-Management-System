
//////////////////////

import React, { useState } from "react";
import PatientTable from "./PatientTable";
import Logout from "./Logout";
import axios from "axios";
import { Modal, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AdminDashboard() {
  // ---------- Add Staff States ----------
  const [showAddModal, setShowAddModal] = useState(false);
  const [staffName, setStaffName] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffPassword, setStaffPassword] = useState("");
  const [staffRole, setStaffRole] = useState("Assistant");

  // ---------- Delete Staff States ----------
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteEmail, setDeleteEmail] = useState("");

  // ---------- Modal Handlers ----------
  const handleShowAdd = () => setShowAddModal(true);
  const handleCloseAdd = () => setShowAddModal(false);
  const handleShowDelete = () => setShowDeleteModal(true);
  const handleCloseDelete = () => setShowDeleteModal(false);

  // ---------- Add Staff Function ----------
  const handleAddStaff = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `https://localhost:7126/api/Auth/register?role=${staffRole}`,
        {
          username: staffName,
          email: staffEmail,
          password: staffPassword,
        }
      );
      alert(`New ${staffRole} account created successfully!`);
     
      setStaffRole("Assistant");
      clearSet();
      handleCloseAdd();
    } catch (error) {
      console.error(error);
      alert("Failed to create staff account.");
    }
  };

  const clearSet=()=>{

     setStaffName("");
      setStaffEmail("");
      setStaffPassword("");
  }

  // ---------- Delete Staff Function ----------
  const handleDeleteStaff = async (e) => {
    e.preventDefault();

    try {
      await axios.delete(`https://localhost:7126/api/Auth/delete/${deleteEmail}`);
      // alert(`User with email '${deleteEmail}' has been deleted successfully.`);
      setDeleteEmail("");
      handleCloseDelete();
      toast.success(`User '${deleteEmail}' successfully deleted!`);

    } catch (error) {
      console.error(error);
      // alert("Failed to delete user. Please make sure the email is correct.");
      // toast.fail('Failed to delete '${deleteEmail}' ');
      toast.fail(`Failed to delete User '${deleteEmail}'`);
    }
  };

  return (
    <div className="container mt-4">
      <h1>Admin Dashboard</h1>

      {/* Action Buttons */}
      <div className="d-flex gap-3 mb-3">
        <Button variant="primary" onClick={handleShowAdd}>
          Add Staff
        </Button>
        <Button variant="danger" onClick={handleShowDelete}>
          Delete Staff
        </Button>
      </div>

      {/* Patient Table */}
      <PatientTable canEdit={true} canDelete={true} />

      {/* ---------- Add Staff Modal ---------- */}
      <Modal show={showAddModal} onHide={handleCloseAdd}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Staff</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAddStaff}>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter full name"
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={staffEmail}
                onChange={(e) => setStaffEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                value={staffPassword}
                onChange={(e) => setStaffPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={staffRole}
                onChange={(e) => setStaffRole(e.target.value)}
              >
                <option value="Doctor">Doctor</option>
                <option value="Assistant">Assistant</option>
                <option value="Admin">Admin</option>
              </Form.Select>
            </Form.Group>

            <Button variant="success" type="submit">
              Add Staff
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* ---------- Delete Staff Modal ---------- */}
      <Modal show={showDeleteModal} onHide={handleCloseDelete}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Staff Account</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleDeleteStaff}>
            <Form.Group className="mb-3">
              <Form.Label>Email of Staff to Delete</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter staff email"
                value={deleteEmail}
                onChange={(e) => setDeleteEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="danger" type="submit">
              Delete
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      <Logout />
    </div>
  );
}

export default AdminDashboard;
