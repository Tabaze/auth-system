import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Row, Col, Image, Button, Form } from 'react-bootstrap';
import { updateUser } from '../../store/authSlice';
import './profile.css';

const Profile = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  // Initialize form data with user data immediately
  const [formData, setFormData] = useState({
    nom: user?.nom || '',
    prenom: user?.prenom || '',
    pseudo: user?.pseudo || '',
    email: user?.email || '',
    Pays: user?.Pays || '',
    age: user?.age || '',
    Devise: user?.Devise || '',
    avatar: user?.avatar || ''
  });

  const [showMessage, setShowMessage] = useState(false);

  // Initialization for password fields
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  // Update local state if user in Redux changes (e.g. initial load)
  React.useEffect(() => {
    if (user) {
      setFormData({
        nom: user.nom || '',
        prenom: user.prenom || '',
        pseudo: user.pseudo || '',
        email: user.email || '',
        Pays: user.Pays || '',
        age: user.age || '',
        Devise: user.Devise || '',
        avatar: user.avatar || '',
        MotDePasse: user.MotDePasse || ''
      });
    }
  }, [user]);

  if (!user) {
    return <div className="text-center mt-5 text-muted">No user data available.</div>;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    setError('');

    let updatedPayload = { ...formData };

    // Password validation logic
    if (passwords.newPassword || passwords.currentPassword) {
      if (passwords.currentPassword !== user.MotDePasse) {
        setError('Current password is incorrect.');
        return;
      }
      if (passwords.newPassword !== passwords.confirmPassword) {
        setError('New passwords do not match.');
        return;
      }
      if (passwords.newPassword.length < 6) {
        setError('New password must be at least 6 characters.');
        return;
      }
      // If validation passes, update the password in our payload cleanly
      updatedPayload = { ...updatedPayload, MotDePasse: passwords.newPassword };
    }

    dispatch(updateUser(updatedPayload));
    setShowMessage(true);
    setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' }); // Reset password fields
    setTimeout(() => setShowMessage(false), 3000);
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4 fw-bold text-dark">Edit Profile</h2>
      <Row className="justify-content-center">
        <Col lg={10}>
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">

              {showMessage && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  Profile updated successfully!
                </div>
              )}

              {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                  {error}
                </div>
              )}

              <Form onSubmit={handleSave}>
                <Row className="mb-4">
                  {/* Avatar Section */}
                  <Col md={4} className="text-center mb-3 mb-md-0 border-end">
                    <div className="d-flex flex-column align-items-center">
                      <Image
                        src={formData.avatar || "https://via.placeholder.com/150"}
                        roundedCircle
                        width="150"
                        height="150"
                        className="border border-3 border-light shadow-sm mb-3 bg-white"
                        style={{ objectFit: 'cover' }}
                        alt="avatar"
                      />
                      <Form.Group controlId="formFile" className="mb-3 w-100 px-3">
                        <Form.Label className="small text-muted">Upload Profile Picture</Form.Label>
                        <Form.Control
                          type="file"
                          size="sm"
                          accept="image/*"
                          onChange={handleFileChange}
                        />
                      </Form.Group>
                      <div className="text-muted small">
                        Allowed *.jpeg, *.jpg, *.png, *.gif
                        <br /> max size of 3.1 MB
                      </div>
                    </div>
                  </Col>

                  {/* User Details Section */}
                  <Col md={8}>
                    <h5 className="mb-3 fw-bold text-primary">User Information</h5>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">First Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="prenom"
                            value={formData.prenom}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">Last Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="nom"
                            value={formData.nom}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">Display Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="pseudo"
                            value={formData.pseudo}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">Email</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>

                      <Col md={4}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">Country</Form.Label>
                          <Form.Control
                            type="text"
                            name="Pays"
                            value={formData.Pays}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={4}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">Currency</Form.Label>
                          <Form.Control
                            type="text"
                            name="Devise"
                            value={formData.Devise}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={4}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">Age</Form.Label>
                          <Form.Control
                            type="number"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <hr className="my-4" />

                    <h5 className="mb-3 fw-bold text-danger">Change Password</h5>
                    <Row className="g-3">
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">Current Password</Form.Label>
                          <Form.Control
                            type="password"
                            name="currentPassword"
                            value={passwords.currentPassword}
                            onChange={handlePasswordChange}
                            placeholder="To save changes, enter current password"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">New Password</Form.Label>
                          <Form.Control
                            type="password"
                            name="newPassword"
                            value={passwords.newPassword}
                            onChange={handlePasswordChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">Confirm Password</Form.Label>
                          <Form.Control
                            type="password"
                            name="confirmPassword"
                            value={passwords.confirmPassword}
                            onChange={handlePasswordChange}
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <div className="mt-4 d-flex justify-content-end gap-2">
                      <Button type="submit" variant="primary" className="px-4">Save Changes</Button>
                    </div>
                  </Col>
                </Row>
              </Form>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
