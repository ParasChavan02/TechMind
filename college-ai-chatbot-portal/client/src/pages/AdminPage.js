import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminPanel from '../components/AdminPanel';

const AdminPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="vh-100 d-flex flex-column bg-dark-custom">
      {/* Header */}
      <nav className="navbar navbar-dark-custom navbar-admin shadow-lg">
        <div className="container-fluid px-4 py-3">
          <div className="navbar-brand d-flex align-items-center mb-0">
            <div className="icon-wrapper icon-wrapper-admin me-3">
              <i className="bi bi-shield-check"></i>
            </div>
            <span className="brand-text">TechMinds Admin</span>
          </div>
          
          <div className="d-flex align-items-center gap-3">
            <span className="welcome-text d-none d-md-inline">
              Welcome, <strong>{user?.name}</strong> <span className="badge bg-light text-dark ms-1">Admin</span>
            </span>
            
            <button
              className="nav-btn nav-btn-chat"
              onClick={() => navigate('/chat')}
            >
              <i className="bi bi-chat-dots-fill"></i>
              <span className="btn-text">Chat</span>
            </button>
            
            <button
              className="nav-btn nav-btn-logout"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right"></i>
              <span className="btn-text">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Admin Panel Content */}
      <div className="flex-grow-1 bg-dark-custom">
        <AdminPanel />
      </div>
    </div>
  );
};

export default AdminPage;