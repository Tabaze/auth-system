import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Row, Col, Card, Table, Button, Form, InputGroup, Modal, Badge } from 'react-bootstrap';
import { addUser, editUser, deleteUser } from '../../store/authSlice';

const Users = () => {
    const users = useSelector((state) => state.auth.users);
    const dispatch = useDispatch();

    const [viewMode, setViewMode] = useState('list'); // 'list' or 'card'
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [newUser, setNewUser] = useState({
        nom: '',
        prenom: '',
        email: '',
        pseudo: '',
        MotDePasse: '',
        avatar: '',
        role: 'User',
        status: 'Active'
    });

    const isEditing = !!newUser.id;

    const filteredUsers = users.filter(user =>
        user.nom?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.prenom?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewUser(prev => ({ ...prev, avatar: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveUser = (e) => {
        e.preventDefault();
        if (isEditing) {
            dispatch(editUser(newUser));
        } else {
            dispatch(addUser({
                ...newUser,
                avatar: newUser.avatar || `https://ui-avatars.com/api/?name=${newUser.prenom}+${newUser.nom}`,
                Pays: 'Unknown',
                Devise: 'USD',
                age: 25
            }));
        }
        handleCancel();
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewUser({ ...newUser, [name]: value });
    };

    const handleEditClick = (user) => {
        setNewUser(user);
        setShowModal(true);
    };

    const handleDeleteUser = (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            dispatch(deleteUser(id));
        }
    };

    const handleCancel = () => {
        setNewUser({ nom: '', prenom: '', email: '', pseudo: '', MotDePasse: '', avatar: '', role: 'User', status: 'Active' });
        setShowModal(false);
    };

    return (
        <Container className="py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-dark m-0">User Management</h2>
                <Button variant="primary" onClick={() => setShowModal(true)}>
                    <i className="bi bi-plus-lg me-2"></i>Add New User
                </Button>
            </div>

            <Card className="border-0 shadow-sm mb-4">
                <Card.Body>
                    <Row className="g-3 align-items-center">
                        <Col md={6}>
                            <InputGroup>
                                <InputGroup.Text className="bg-white border-end-0">
                                    <i className="bi bi-search text-muted"></i>
                                </InputGroup.Text>
                                <Form.Control
                                    placeholder="Search users by name, email..."
                                    className="border-start-0 ps-0"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </InputGroup>
                        </Col>
                        <Col md={6} className="text-md-end">
                            <div className="btn-group" role="group">
                                <Button
                                    variant={viewMode === 'list' ? 'primary' : 'outline-primary'}
                                    onClick={() => setViewMode('list')}
                                >
                                    <i className="bi bi-list-ul me-2"></i>List
                                </Button>
                                <Button
                                    variant={viewMode === 'card' ? 'primary' : 'outline-primary'}
                                    onClick={() => setViewMode('card')}
                                >
                                    <i className="bi bi-grid-fill me-2"></i>Grid
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>

            {viewMode === 'list' ? (
                <Card className="border-0 shadow-sm">
                    <Table hover responsive className="mb-0 align-middle">
                        <thead className="bg-light">
                            <tr>
                                <th className="border-0 py-3 ps-4">User</th>
                                <th className="border-0 py-3">Role</th>
                                <th className="border-0 py-3">Status</th>
                                <th className="border-0 py-3">Location</th>
                                <th className="border-0 py-3 text-end pe-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map(user => (
                                <tr key={user.id}>
                                    <td className="ps-4">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src={user.avatar || 'https://via.placeholder.com/40'}
                                                className="rounded-circle me-3"
                                                width="40"
                                                height="40"
                                                alt=""
                                            />
                                            <div>
                                                <div className="fw-bold text-dark">{user.prenom} {user.nom}</div>
                                                <div className="small text-muted">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><Badge bg="info" className="fw-normal text-white">{user.role || 'User'}</Badge></td>
                                    <td>
                                        <Badge bg="success" className="fw-normal">Active</Badge>
                                    </td>
                                    <td className="text-secondary">{user.Pays || 'N/A'}</td>
                                    <td className="text-end pe-4">
                                        <Button variant="button" className="text-primary p-0 me-2" onClick={() => handleEditClick(user)}>
                                            <i className="bi bi-pencil-square"></i>Edit
                                        </Button>
                                        <Button variant="button" className="text-danger p-0" onClick={() => handleDeleteUser(user.id)}>
                                            <i className="bi bi-trash"></i>Delete
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card>
            ) : (
                <Row className="g-4">
                    {filteredUsers.map(user => (
                        <Col md={6} lg={4} key={user.id}>
                            <Card className="border-0 shadow-sm h-100">
                                <Card.Body className="text-center p-4">
                                    <div className="position-absolute top-0 end-0 p-3">
                                        <Badge bg="success" className="rounded-pill">Active</Badge>
                                    </div>
                                    <div className="position-absolute top-0 start-0 p-3">
                                        <Button variant="link" className="text-primary p-0 me-2" onClick={() => handleEditClick(user)}>
                                            <i className="bi bi-pencil-square fs-5"></i>
                                        </Button>
                                        <Button variant="link" className="text-danger p-0" onClick={() => handleDeleteUser(user.id)}>
                                            <i className="bi bi-trash fs-5"></i>
                                        </Button>
                                    </div>
                                    <img
                                        src={user.avatar || 'https://via.placeholder.com/80'}
                                        className="rounded-circle mb-3 border border-3 border-light shadow-sm"
                                        width="80"
                                        height="80"
                                        alt=""
                                    />
                                    <h5 className="fw-bold mb-1">{user.prenom} {user.nom}</h5>
                                    <p className="text-muted small mb-3">{user.email}</p>
                                    <div className="d-flex justify-content-center gap-2 mb-4">
                                        <Badge bg="light" className="text-dark border">{user.role || 'User'}</Badge>
                                        <Badge bg="light" className="text-dark border">{user.Pays || 'N/A'}</Badge>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}

            {/* Add/Edit User Modal */}
            <Modal show={showModal} onHide={handleCancel} centered size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{isEditing ? 'Edit User' : 'Add New User'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSaveUser}>
                        <Row>
                            {/* Left Column: Photo & Preview */}
                            <Col md={4} className="border-end d-flex flex-column align-items-center justify-content-center p-3">
                                <div className="mb-3 position-relative">
                                    <img
                                        src={newUser.avatar || 'https://via.placeholder.com/150?text=Photo'}
                                        alt="Preview"
                                        className="rounded-circle border shadow-sm bg-white"
                                        width="150"
                                        height="150"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                                <Form.Group className="w-100 text-center">
                                    <Form.Label className="small fw-bold text-muted mb-2">Upload Photo</Form.Label>
                                    <Form.Control type="file" size="sm" accept="image/*" onChange={handleFileChange} />
                                </Form.Group>
                            </Col>

                            {/* Right Column: Inputs */}
                            <Col md={8} className="p-3">
                                <Row className="g-3">
                                    <Col md={6}>
                                        <Form.Group>
                                            <Form.Label>First Name</Form.Label>
                                            <Form.Control required name="prenom" value={newUser.prenom} onChange={handleInputChange} />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group>
                                            <Form.Label>Last Name</Form.Label>
                                            <Form.Control required name="nom" value={newUser.nom} onChange={handleInputChange} />
                                        </Form.Group>
                                    </Col>
                                    <Col md={12}>
                                        <Form.Group>
                                            <Form.Label>Email</Form.Label>
                                            <Form.Control required type="email" name="email" value={newUser.email} onChange={handleInputChange} />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group>
                                            <Form.Label>Username</Form.Label>
                                            <Form.Control required name="pseudo" value={newUser.pseudo} onChange={handleInputChange} />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group>
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control type="password" name="MotDePasse" value={newUser.MotDePasse} onChange={handleInputChange} placeholder={isEditing ? "(Unchanged)" : ""} required={!isEditing} />
                                        </Form.Group>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>

                        <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
                            <Button variant="secondary" onClick={handleCancel}>Cancel</Button>
                            <Button variant="primary" type="submit" className="px-4">{isEditing ? 'Save Changes' : 'Add User'}</Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default Users;
