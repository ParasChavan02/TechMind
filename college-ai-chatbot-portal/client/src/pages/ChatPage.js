import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Chatbot from '../components/Chatbot';

const ChatPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="vh-100 d-flex flex-column bg-dark-custom">
      {/* Header */}
      <nav className="navbar navbar-dark-custom shadow-lg">
        <div className="container-fluid px-4 py-3">
          <div className="navbar-brand d-flex align-items-center mb-0">
            <div className="icon-wrapper me-3">
              <i className="bi bi-robot"></i>
            </div>
            <span className="brand-text">TechMinds AI</span>
          </div>
          
          <div className="d-flex align-items-center gap-3">
            <span className="welcome-text d-none d-md-inline">
              Welcome, <strong>{user?.name}</strong>
            </span>
            
            {user?.role === 'admin' && (
              <button
                className="nav-btn nav-btn-admin"
                onClick={() => navigate('/admin')}
              >
                <i className="bi bi-gear-fill"></i>
                <span className="btn-text">Admin Panel</span>
              </button>
            )}
            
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

      {/* Chat Container */}
      <div className="flex-grow-1 d-flex">
        <div className="container-fluid p-0 h-100">
          <div className="row h-100 g-0">
            {/* Chat Area */}
            <div className="col-12 col-lg-8 h-100">
              <Chatbot />
            </div>
            
            {/* Sidebar */}
            <div className="col-lg-4 bg-dark-secondary border-start border-dark-custom d-none d-lg-block">
              <div className="p-4">
                <h5 className="mb-3 text-light-custom">
                  <i className="bi bi-info-circle me-2"></i>
                  How can I help you?
                </h5>
                
                <div className="list-group list-group-flush">
                  <div className="list-group-item border-0 bg-transparent px-0">
                    <strong className="text-light-custom">🎓 College Enquiries</strong>
                    <p className="text-muted-custom mb-0 small">
                      Admissions, courses, fees, scholarships, placements, and campus facilities
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="alert alert-info border-0" style={{backgroundColor: 'rgba(13, 202, 240, 0.1)', borderColor: '#0dcaf0'}}>
                    <i className="bi bi-lightbulb me-2 text-info"></i>
                    <strong className="text-info">Tip:</strong> <span className="text-light-custom">Be specific in your questions for better responses!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;