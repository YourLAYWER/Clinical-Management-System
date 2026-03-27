// import React, { useState, useEffect, Fragment } from "react";
// import Table from 'react-bootstrap/Table';
// import 'bootstrap/dist/css/bootstrap.css';
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';
// import Row from 'react-bootstrap/Row';
// import Col from 'react-bootstrap/Col';
// import axios from 'axios';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';



// const MedAppCRUD = () => {
//     const [show, setShow] = useState(false);

//     const handleClose = () => setShow(false);
//     const handleShow = () => setShow(true);

//     const [showAdd, setShowAdd] = useState(false);

//     const handleAddClose = () => setShowAdd(false);
//     const handleAddShow = () => setShowAdd(true);


//     const [Name, setName] = useState('')
//     const [Surname, setSurname] = useState('')
//     const [Username, setUsername] = useState('')
//     const [Gender, setGender] = useState('')
//     const [Email, setEmail] = useState('')
//     const [HomeAddress, setHomeAddress] = useState('')
//     const [PhoneNumber, setPhoneNumber] = useState('')
//     const [HasMedicalAid, setHasMedicalAid] = useState(false)
//     const [MedicalAid, setMedicalAid] = useState('')

//     const [editId, setEditId] = useState('')
//     const [editName, setEditName] = useState('')
//     const [editSurname, setEditSurname] = useState('')
//     const [editUsername, setEditUsername] = useState('')
//     const [editGender, setEditGender] = useState('')
//     const [editEmail, setEditEmail] = useState('')
//     const [editHomeAddress, setEditHomeAddress] = useState('')
//     const [editPhoneNumber, setEditPhoneNumber] = useState('')
//     const [editHasMedicalAid, setEditHasMedicalAid] = useState(false)
//     const [editMedicalAid, setEditMedicalAid] = useState('')



//     const [data, setData] = useState([]);
//     useEffect(() => {
//         getPatientsData();
//     }, []);

//     const getPatientsData = () => {
//         axios.get('https://localhost:7126/api/Patient')
//             .then((result) => { setData(result.data) })
//             .catch((error) => { console.log(error) })
//     }

//     const handleSave = () => {
//         const url = 'https://localhost:7126/api/Patient'
//         const data = {

//             "name": Name,
//             "surname": Surname,
//             "userName": Username,
//             "gender": Gender,
//             "email": Email,
//             "homeAddress": HomeAddress,
//             "phoneNumber": PhoneNumber,
//             "hasMedicalAid": HasMedicalAid,
//             "MedicalAid": MedicalAid
//         }

//         axios.post(url, data)
//             .then((result) => {
//                 getPatientsData()
//                 clear();
//                 toast.success('Patient added succesfully!');
//                 handleAddClose();
//             })
//     }

//     const clear = () => {
//         setName('');
//         setSurname('');
//         setUsername('');
//         setEmail('');
//         setGender('');
//         setHomeAddress('');
//         setPhoneNumber('');
//         setHasMedicalAid('');
//         setMedicalAid('');

//         setEditId('');
//         setEditName('');
//         setEditSurname('');
//         setEditUsername('');
//         setEditEmail('');
//         setEditGender('');
//         setEditHomeAddress('');
//         setEditPhoneNumber('');
//         setEditHasMedicalAid('');
//         setEditMedicalAid('');
//     }

//     const handleEdit = (id) => {
//         handleShow();
//         axios.get('https://localhost:7126/api/Patient/' + id)
//             .then((result) => {
//                 setEditId(result.data.id);
//                 setEditName(result.data.name);
//                 setEditSurname(result.data.surname);
//                 setEditUsername(result.data.userName);
//                 setEditEmail(result.data.email);
//                 setEditGender(result.data.gender);
//                 setEditHomeAddress(result.data.homeAddress);
//                 setEditPhoneNumber(result.data.phoneNumber);
//                 setEditHasMedicalAid(result.data.hasMedicalAid);
//                 setEditMedicalAid(result.data.medicalAid);


//             })
//             .catch((error) => {
//                 console.log(error)

//             })
//     }

//     const handleUpdate = () => {
//         const url = 'https://localhost:7126/api/Patient?Id=' + editId;

//         const data = {


//             "name": editName,
//             "surname": editSurname,
//             "userName": editUsername,
//             "gender": editGender,
//             "email": editEmail,
//             "homeAddress": editHomeAddress,
//             "phoneNumber": editPhoneNumber,
//             "hasMedicalAid": editHasMedicalAid === "true", // convert to boolean
//             "medicalAid": editMedicalAid

//         }

//         axios.put(url, data)
//             .then((result) => {
//                 getPatientsData()
//                 clear();
//                 toast.success('Patient updated succesfully!');
//             })
//     }

//     const handleDelete = (id) => {
//         if (window.confirm("Are you sure you want to delete this patient?") == true) {

//             axios.delete('https://localhost:7126/api/Patient?id=' + id)
//                 .then((result) => {
//                     if (result.status === 200) {
//                         toast.success('Patient has been deleted successfully');
//                         getPatientsData();
//                     }
//                 })
//                 .catch((error) => {
//                     toast.error(error);
//                 })
//         }

//     }

//     return (
//         <Fragment>
//             <ToastContainer />
//             <br></br>
           
//             <div className="d-flex justify-content-end mb-3">
//                 <Button variant="success" onClick={handleAddShow}>
//                     Add New Patient
//                 </Button>
//             </div>

//             <br></br>
//             <Table striped bordered hover>
//                 <thead>
//                     <tr>
//                         <th>#</th>
//                         <th>Name</th>
//                         <th>Surname</th>
//                         <th>Username</th>
//                         <th>Gender</th>
//                         <th>Email</th>
//                         <th>HomeAddress</th>
//                         <th>Phonenumber</th>
//                         <th>HasMedicalAid</th>
//                         <th>MedicalAid</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {
//                         data && data.length > 0 ?
//                             data.map((items, index) => {
//                                 return (<tr key={index}>
//                                     <td>{index + 1}</td>
//                                     <td>{items.name}</td>
//                                     <td>{items.surname}</td>
//                                     <td>{items.userName}</td>
//                                     <td>{items.gender}</td>
//                                     <td>{items.email}</td>
//                                     <td>{items.homeAddress}</td>
//                                     <td>{items.phoneNumber}</td>
//                                     <td>{items.hasMedicalAid ? "Yes" : "No"}</td>
//                                     <td>{items.medicalAid}</td>
//                                     <td colSpan={2}>
//                                         <button className="btn btn-primary" onClick={() => handleEdit(items.id)}>Edit</button> &nbsp;
//                                         <button className="btn btn-danger" onClick={() => handleDelete(items.id)}>Delete</button>
//                                     </td>
//                                 </tr>)
//                             })
//                             :
//                             (<tr>
//                                 <td colSpan="10" className="text-center">Loading...</td>
//                             </tr>)

//                     }

//                 </tbody>
//             </Table>

//             {/* Add Patient Modal */}
//             <Modal show={showAdd} onHide={handleAddClose}>
//                 <Modal.Header closeButton>
//                     <Modal.Title>Add New Patient</Modal.Title>
//                 </Modal.Header>
//                 <Modal.Body>
//                     <Row className="mb-2">
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Name"
//                                 value={Name} onChange={(e) => setName(e.target.value)} />
//                         </Col>
//                     </Row>
//                     <Row className="mb-2">
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Surname"
//                                 value={Surname} onChange={(e) => setSurname(e.target.value)} />
//                         </Col>
//                     </Row>
//                     <Row className="mb-2">
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Username"
//                                 value={Username} onChange={(e) => setUsername(e.target.value)} />
//                         </Col>
//                     </Row>
//                     <Row Row className="mb-2">
//                         <Col>
//                             <label>Select Gender</label>
//                             <select
//                                 className="form-select"
//                                 value={Gender}
//                                 onChange={(e) => setGender(e.target.value)}
//                             >
//                                 <option value="">-- Select Gender--</option>
//                                 <option value="Male">Male</option>
//                                 <option value="Female">Female</option>
//                             </select>
//                         </Col>
//                     </Row>
//                     <Row className="mb-2">
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Email"
//                                 value={Email} onChange={(e) => setEmail(e.target.value)} />
//                         </Col>
//                     </Row>
//                     <Row className="mb-2">
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Home Address"
//                                 value={HomeAddress} onChange={(e) => setHomeAddress(e.target.value)} />
//                         </Col>
//                     </Row>
//                     <Row className="mb-2">
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Phone Number"
//                                 value={PhoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
//                         </Col>
//                     </Row>
//                     <Row Row className="mb-2">
//                         <Col>
//                             <label>Has Medical Aid?</label>
//                             <select
//                                 className="form-select"
//                                 value={HasMedicalAid ? "true" : "false"}
//                                 onChange={(e) => setHasMedicalAid(e.target.value)}
//                             >
//                                 <option value="true" >Yes</option>
//                                 <option value="false">No</option>
//                             </select>
//                         </Col>
//                     </Row>
//                     <Row className="mb-2">
//                         <Col>
//                             <label>Select Medical Aid</label>
//                             <select
//                                 className="form-select"
//                                 value={MedicalAid}
//                                 onChange={(e) => setMedicalAid(e.target.value)}
//                             >
//                                 <option value="none">-- Select Medical Aid --</option>
//                                 <option value="Bonitas">Bonitas</option>
//                                 <option value="Discovery">Discovery</option>
//                                 <option value="Momentum">Momentum</option>
//                             </select>
//                         </Col>
//                     </Row>


//                 </Modal.Body>
//                 <Modal.Footer>
//                     <Button variant="secondary" onClick={handleAddClose}>Close</Button>
//                     <Button variant="primary" onClick={handleSave}>Save</Button>
//                 </Modal.Footer>
//             </Modal>

//             {/*Separation, below is edit modal */}
//             <Modal show={show} onHide={handleClose}>
//                 <Modal.Header closeButton>
//                     <Modal.Title>Edit patient Details</Modal.Title>
//                 </Modal.Header>
//                 <Modal.Body>
//                     <Row>
//                         <label>Name</label>
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Name"
//                                 value={editName} onChange={(e) => setEditName(e.target.value)} />
//                         </Col>
//                     </Row>&nbsp;

//                     <Row>
//                         <label>Surname</label>
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Surname"
//                                 value={editSurname} onChange={(e) => setEditSurname(e.target.value)} />
//                         </Col>
//                     </Row>&nbsp;

//                     <Row>
//                         <label>Username</label>
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Username"
//                                 value={editUsername} onChange={(e) => setEditUsername(e.target.value)} />
//                         </Col>
//                     </Row>&nbsp;

//                     <Row>
//                         <label>Gender</label>
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Gender"
//                                 value={editGender} onChange={(e) => setEditGender(e.target.value)} />
//                         </Col>
//                     </Row>&nbsp;

//                     <Row>
//                         <label>Email</label>
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Email"
//                                 value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
//                         </Col>
//                     </Row>&nbsp;

//                     <Row>
//                         <label>HomeAddress</label>
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Home Address"
//                                 value={editHomeAddress} onChange={(e) => setEditHomeAddress(e.target.value)} />
//                         </Col>
//                     </Row>&nbsp;

//                     <Row>
//                         <label>PhoneNumber</label>
//                         <Col>
//                             <input type="text" className="form-control" placeholder="Enter Phone Number"
//                                 value={editPhoneNumber} onChange={(e) => setEditPhoneNumber(e.target.value)} />
//                         </Col>
//                     </Row>&nbsp;

//                     <Row Row className="mb-2">
//                         <Col>
//                             <label>Has Medical Aid?</label>
//                             <select
//                                 className="form-select"
//                                 value={editHasMedicalAid}
//                                 onChange={(e) => setEditHasMedicalAid(e.target.value)}
//                             >
//                                 <option value="true">Yes</option>
//                                 <option value="false">No</option>
//                             </select>
//                         </Col>
//                     </Row>&nbsp;
//                     <Row className="mb-2">
//                         <Col>
//                             <label>Select Medical Aid</label>
//                             <select
//                                 className="form-select"
//                                 value={editMedicalAid}
//                                 onChange={(e) => setEditMedicalAid(e.target.value)}
//                             >
//                                 <option value="">-- Select Medical Aid --</option>
//                                 <option value="Bonitas">Bonitas</option>
//                                 <option value="Discovery">Discovery</option>
//                                 <option value="Momentum">Momentum</option>
//                             </select>
//                         </Col>
//                     </Row>

//                 </Modal.Body>
//                 <Modal.Footer>
//                     <Button variant="secondary" onClick={handleClose}>
//                         Close
//                     </Button>
//                     <Button variant="primary" onClick={handleUpdate}>
//                         Save Changes
//                     </Button>
//                 </Modal.Footer>
//             </Modal>
//         </Fragment>
//     )
// }

// export default MedAppCRUD;

/////////////////////////////////////////////////////////

// import React, { useState, useEffect, Fragment } from "react";
// import Table from 'react-bootstrap/Table';
// import 'bootstrap/dist/css/bootstrap.css';
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';
// import Row from 'react-bootstrap/Row';
// import Col from 'react-bootstrap/Col';
// import axios from 'axios';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// // Single-file component ready to paste into your React app (e.g. src/components/MedAppCRUD.jsx)

// const API_BASE = process.env.REACT_APP_API_URL || 'https://localhost:7126';

// // create an axios instance that automatically attaches the bearer token
// const axiosInstance = axios.create({ baseURL: API_BASE });
// axiosInstance.interceptors.request.use((config) => {
//     const token = localStorage.getItem('token');
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
// }, (error) => Promise.reject(error));

// const MedAppCRUD = () => {
//     const [showAdd, setShowAdd] = useState(false);
//     const [showEdit, setShowEdit] = useState(false);

//     const [loading, setLoading] = useState(false);
//     const [data, setData] = useState([]);

//     // Add form state
//     const [name, setName] = useState('');
//     const [surname, setSurname] = useState('');
//     const [username, setUsername] = useState('');
//     const [gender, setGender] = useState('');
//     const [email, setEmail] = useState('');
//     const [homeAddress, setHomeAddress] = useState('');
//     const [phoneNumber, setPhoneNumber] = useState('');
//     const [hasMedicalAid, setHasMedicalAid] = useState(false);
//     const [medicalAid, setMedicalAid] = useState('');

//     // Edit form state
//     const [editId, setEditId] = useState(null);
//     const [editName, setEditName] = useState('');
//     const [editSurname, setEditSurname] = useState('');
//     const [editUsername, setEditUsername] = useState('');
//     const [editGender, setEditGender] = useState('');
//     const [editEmail, setEditEmail] = useState('');
//     const [editHomeAddress, setEditHomeAddress] = useState('');
//     const [editPhoneNumber, setEditPhoneNumber] = useState('');
//     const [editHasMedicalAid, setEditHasMedicalAid] = useState(false);
//     const [editMedicalAid, setEditMedicalAid] = useState('');

//     useEffect(() => {
//         fetchPatients();
//     }, []);

//     const fetchPatients = async () => {
//         try {
//             setLoading(true);
//             const res = await axiosInstance.get('https://localhost:7126/api/Patient');
//             setData(res.data || []);
//         } catch (err) {
//             console.error(err);
//             toast.error('Failed to load patients. Make sure you are logged in and the token is set.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const validatePatient = ({ name, surname, username, gender, email }) => {
//         if (!name || !surname || !username || !gender || !email) {
//             toast.error('Please fill in all required fields (Name, Surname, Username, Gender, Email).');
//             return false;
//         }
//         return true;
//     };

//     const handleSave = async () => {
//         const payload = {
//             name,
//             surname,
//             userName: username,
//             gender,
//             email,
//             homeAddress,
//             phoneNumber,
//             hasMedicalAid: !!hasMedicalAid,
//             medicalAid: hasMedicalAid ? medicalAid : ''
//         };

//         if (!validatePatient(payload)) return;

//         try {
//             await axiosInstance.post('/api/Patient', payload);
//             toast.success('Patient added successfully');
//             setShowAdd(false);
//             clearAddForm();
//             fetchPatients();
//         } catch (err) {
//             console.error(err);
//             toast.error(err?.response?.data || 'Failed to add patient');
//         }
//     };

//     const handleEdit = async (id) => {
//         try {
//             const res = await axiosInstance.get(`/api/Patient/${id}`);
//             const p = res.data;
//             setEditId(p.id);
//             setEditName(p.name || '');
//             setEditSurname(p.surname || '');
//             setEditUsername(p.userName || '');
//             setEditGender(p.gender || '');
//             setEditEmail(p.email || '');
//             setEditHomeAddress(p.homeAddress || '');
//             setEditPhoneNumber(p.phoneNumber || '');
//             setEditHasMedicalAid(!!p.hasMedicalAid);
//             setEditMedicalAid(p.medicalAid || '');
//             setShowEdit(true);
//         } catch (err) {
//             console.error(err);
//             toast.error('Failed to load patient details');
//         }
//     };

//     const handleUpdate = async () => {
//         const payload = {
//             name: editName,
//             surname: editSurname,
//             userName: editUsername,
//             gender: editGender,
//             email: editEmail,
//             homeAddress: editHomeAddress,
//             phoneNumber: editPhoneNumber,
//             hasMedicalAid: !!editHasMedicalAid,
//             medicalAid: editHasMedicalAid ? editMedicalAid : ''
//         };

//         if (!validatePatient(payload)) return;

//         try {
//             await axiosInstance.put(`/api/Patient/${editId}`, payload);
//             toast.success('Patient updated successfully');
//             setShowEdit(false);
//             clearEditForm();
//             fetchPatients();
//         } catch (err) {
//             console.error(err);
//             toast.error(err?.response?.data || 'Failed to update patient');
//         }
//     };

//     const handleDelete = async (id) => {
//         if (!window.confirm('Are you sure you want to delete this patient?')) return;
//         try {
//             await axiosInstance.delete(`/api/Patient/${id}`);
//             toast.success('Patient deleted');
//             fetchPatients();
//         } catch (err) {
//             console.error(err);
//             toast.error('Failed to delete patient');
//         }
//     };

//     const clearAddForm = () => {
//         setName('');
//         setSurname('');
//         setUsername('');
//         setGender('');
//         setEmail('');
//         setHomeAddress('');
//         setPhoneNumber('');
//         setHasMedicalAid(false);
//         setMedicalAid('');
//     };

//     const clearEditForm = () => {
//         setEditId(null);
//         setEditName('');
//         setEditSurname('');
//         setEditUsername('');
//         setEditGender('');
//         setEditEmail('');
//         setEditHomeAddress('');
//         setEditPhoneNumber('');
//         setEditHasMedicalAid(false);
//         setEditMedicalAid('');
//     };

//     return (
//         <Fragment>
//             <ToastContainer />
//             <div className="container mt-4">
//                 <div className="d-flex justify-content-between align-items-center mb-3">
//                     <h3>Patients</h3>
//                     <div>
//                         <Button variant="success" onClick={() => setShowAdd(true)}>Add New Patient</Button>
//                         <Button variant="secondary" className="ms-2" onClick={fetchPatients}>Refresh</Button>
//                     </div>
//                 </div>

//                 <Table striped bordered hover responsive>
//                     <thead>
//                         <tr>
//                             <th>#</th>
//                             <th>Name</th>
//                             <th>Surname</th>
//                             <th>Username</th>
//                             <th>Gender</th>
//                             <th>Email</th>
//                             <th>Home Address</th>
//                             <th>Phone</th>
//                             <th>Has Medical Aid</th>
//                             <th>Medical Aid</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {loading ? (
//                             <tr><td colSpan={11} className="text-center">Loading...</td></tr>
//                         ) : data.length === 0 ? (
//                             <tr><td colSpan={11} className="text-center">No patients found</td></tr>
//                         ) : (
//                             data.map((p, idx) => (
//                                 <tr key={p.id}>
//                                     <td>{idx + 1}</td>
//                                     <td>{p.name}</td>
//                                     <td>{p.surname}</td>
//                                     <td>{p.userName}</td>
//                                     <td>{p.gender}</td>
//                                     <td>{p.email}</td>
//                                     <td>{p.homeAddress}</td>
//                                     <td>{p.phoneNumber}</td>
//                                     <td>{p.hasMedicalAid ? 'Yes' : 'No'}</td>
//                                     <td>{p.medicalAid}</td>
//                                     <td>
//                                         <Button size="sm" onClick={() => handleEdit(p.id)}>Edit</Button>{' '}
//                                         <Button variant="danger" size="sm" onClick={() => handleDelete(p.id)}>Delete</Button>
//                                     </td>
//                                 </tr>
//                             ))
//                         )}
//                     </tbody>
//                 </Table>

//                 {/* Add Modal */}
//                 <Modal show={showAdd} onHide={() => setShowAdd(false)}>
//                     <Modal.Header closeButton>
//                         <Modal.Title>Add New Patient</Modal.Title>
//                     </Modal.Header>
//                     <Modal.Body>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Surname" value={surname} onChange={(e) => setSurname(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <label>Gender</label>
//                                 <select className="form-select" value={gender} onChange={(e) => setGender(e.target.value)}>
//                                     <option value="">-- Select Gender --</option>
//                                     <option value="Male">Male</option>
//                                     <option value="Female">Female</option>
//                                 </select>
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Home Address" value={homeAddress} onChange={(e) => setHomeAddress(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Phone Number" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <label>Has Medical Aid?</label>
//                                 <select className="form-select" value={hasMedicalAid ? 'true' : 'false'} onChange={(e) => setHasMedicalAid(e.target.value === 'true')}>
//                                     <option value="false">No</option>
//                                     <option value="true">Yes</option>
//                                 </select>
//                             </Col>
//                         </Row>
//                         {hasMedicalAid && (
//                             <Row className="mb-2">
//                                 <Col>
//                                     <label>Select Medical Aid</label>
//                                     <select className="form-select" value={medicalAid} onChange={(e) => setMedicalAid(e.target.value)}>
//                                         <option value="">-- Select Medical Aid --</option>
//                                         <option value="Bonitas">Bonitas</option>
//                                         <option value="Discovery">Discovery</option>
//                                         <option value="Momentum">Momentum</option>
//                                     </select>
//                                 </Col>
//                             </Row>
//                         )}
//                     </Modal.Body>
//                     <Modal.Footer>
//                         <Button variant="secondary" onClick={() => setShowAdd(false)}>Close</Button>
//                         <Button variant="primary" onClick={handleSave}>Save</Button>
//                     </Modal.Footer>
//                 </Modal>

//                 {/* Edit Modal */}
//                 <Modal show={showEdit} onHide={() => setShowEdit(false)}>
//                     <Modal.Header closeButton>
//                         <Modal.Title>Edit Patient</Modal.Title>
//                     </Modal.Header>
//                     <Modal.Body>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Name" value={editName} onChange={(e) => setEditName(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Surname" value={editSurname} onChange={(e) => setEditSurname(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Username" value={editUsername} onChange={(e) => setEditUsername(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <label>Gender</label>
//                                 <select className="form-select" value={editGender} onChange={(e) => setEditGender(e.target.value)}>
//                                     <option value="">-- Select Gender --</option>
//                                     <option value="Male">Male</option>
//                                     <option value="Female">Female</option>
//                                 </select>
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Home Address" value={editHomeAddress} onChange={(e) => setEditHomeAddress(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <input className="form-control" placeholder="Phone Number" value={editPhoneNumber} onChange={(e) => setEditPhoneNumber(e.target.value)} />
//                             </Col>
//                         </Row>
//                         <Row className="mb-2">
//                             <Col>
//                                 <label>Has Medical Aid?</label>
//                                 <select className="form-select" value={editHasMedicalAid ? 'true' : 'false'} onChange={(e) => setEditHasMedicalAid(e.target.value === 'true')}>
//                                     <option value="false">No</option>
//                                     <option value="true">Yes</option>
//                                 </select>
//                             </Col>
//                         </Row>
//                         {editHasMedicalAid && (
//                             <Row className="mb-2">
//                                 <Col>
//                                     <label>Select Medical Aid</label>
//                                     <select className="form-select" value={editMedicalAid} onChange={(e) => setEditMedicalAid(e.target.value)}>
//                                         <option value="">-- Select Medical Aid --</option>
//                                         <option value="Bonitas">Bonitas</option>
//                                         <option value="Discovery">Discovery</option>
//                                         <option value="Momentum">Momentum</option>
//                                     </select>
//                                 </Col>
//                             </Row>
//                         )}
//                     </Modal.Body>
//                     <Modal.Footer>
//                         <Button variant="secondary" onClick={() => setShowEdit(false)}>Close</Button>
//                         <Button variant="primary" onClick={handleUpdate}>Save Changes</Button>
//                     </Modal.Footer>
//                 </Modal>
//             </div>
//         </Fragment>
//     );
// };

// export default MedAppCRUD;
