import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';


const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const displayName = user ? (user.prenom || user.pseudo || "User") : "Guest";

  // Mock Data
  const stats = [
    { label: "Total Views", value: "45.2k", icon: "👁️", bg: "bg-primary-subtle text-primary" },
    { label: "Revenue", value: "$8,942", icon: "💰", bg: "bg-success-subtle text-success" },
    { label: "New Followers", value: "+1,234", icon: "👥", bg: "bg-info-subtle text-info" },
    { label: "Engagement", value: "87%", icon: "📈", bg: "bg-warning-subtle text-warning" },
  ];

  return (
    <Container className="py-4">
      {/* Welcome Banner */}
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm border position-relative overflow-hidden">
        <div className="container-fluid py-2 position-relative" style={{ zIndex: 1 }}>
          <h1 className="display-5 fw-bold text-dark">Hello, {displayName}! 👋</h1>
          <p className="col-md-8 fs-4 text-muted">Here's your daily overview and account activity.</p>
        </div>
        {/* Decorative circle */}
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(0,0,0,0.05)' }}></div>
      </div>

      {/* Stats Grid */}
      <Row className="g-4 mb-4">
        {stats.map((stat, idx) => (
          <Col md={3} sm={6} key={idx}>
            <div className={`card border-0 shadow-sm h-100 ${stat.bg}`}>
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <span className="fs-2 me-2">{stat.icon}</span>
                  <span className="fw-semibold opacity-75">{stat.label}</span>
                </div>
                <h3 className="fw-bold mb-0">{stat.value}</h3>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      <Row className="g-4">
        {/* Main Chart Area Placeholder */}
        <Col lg={8}>
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white py-3">
              <h5 className="mb-0 fw-bold">Traffic Overview</h5>
            </div>
            <div className="card-body">
              <div className="d-flex align-items-end justify-content-between px-4 pb-2" style={{ height: '300px' }}>
                {[40, 70, 50, 90, 60, 80, 45].map((h, i) => (
                  <div key={i} className="rounded-top w-100 mx-1" style={{
                    height: `${h}%`,
                    background: i % 2 === 0 ? '#4e73df' : '#858796',
                    opacity: 0.8
                  }}></div>
                ))}
              </div>
              <div className="d-flex justify-content-between px-4 text-muted small">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
          </div>
        </Col>

        {/* Recent Activity */}
        <Col lg={4}>
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white py-3">
              <h5 className="mb-0 fw-bold">Recent Activity</h5>
            </div>
            <div className="list-group list-group-flush">
              {[
                { user: "Alice M.", action: "liked your post", time: "2 mins ago" },
                { user: "Bob D.", action: "followed you", time: "15 mins ago" },
                { user: "Charlie", action: "commented on...", time: "1 hour ago" },
                { user: "Diana", action: "shared a post", time: "3 hours ago" },
              ].map((item, idx) => (
                <div className="list-group-item px-3 py-3" key={idx}>
                  <div className="d-flex w-100 justify-content-between">
                    <h6 className="mb-1 text-primary">{item.user}</h6>
                    <small className="text-muted">{item.time}</small>
                  </div>
                  <small className="text-secondary">{item.action}</small>
                </div>
              ))}
            </div>
            <div className="card-footer bg-white border-0 text-center py-3">
              <Button variant="link" className="text-decoration-none">View All Activity</Button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
