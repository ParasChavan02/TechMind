import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('faqs');
  const [faqs, setFaqs] = useState([]);
  const [unansweredQuestions, setUnansweredQuestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    category: ''
  });

  useEffect(() => {
    if (activeTab === 'faqs') {
      fetchFAQs();
      fetchCategories();
    } else if (activeTab === 'unanswered') {
      fetchUnansweredQuestions();
    }
  }, [activeTab]);

  const fetchFAQs = async () => {
    try {
      setLoading(true);
      const response = await api.get('/faq');
      setFaqs(response.data.faqs);
    } catch (error) {
      console.error('Error fetching FAQs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/faq/categories');
      setCategories(response.data.categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchUnansweredQuestions = async () => {
    try {
      setLoading(true);
      const response = await api.get('/faq/unanswered/questions');
      setUnansweredQuestions(response.data.questions);
    } catch (error) {
      console.error('Error fetching unanswered questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFaq) {
        await api.put(`/faq/${editingFaq._id}`, formData);
      } else {
        await api.post('/faq', formData);
      }
      setShowModal(false);
      setEditingFaq(null);
      setFormData({ question: '', answer: '', category: '' });
      fetchFAQs();
    } catch (error) {
      console.error('Error saving FAQ:', error);
    }
  };

  const handleEdit = (faq) => {
    setEditingFaq(faq);
    setFormData({
      question: faq.question,
      answer: faq.answer,
      category: faq.category
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this FAQ?')) {
      try {
        await api.delete(`/faq/${id}`);
        fetchFAQs();
      } catch (error) {
        console.error('Error deleting FAQ:', error);
      }
    }
  };

  const markAsResolved = async (id) => {
    try {
      await api.put(`/faq/unanswered/${id}/resolve`);
      fetchUnansweredQuestions();
    } catch (error) {
      console.error('Error marking as resolved:', error);
    }
  };

  const deleteUnansweredQuestion = async (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await api.delete(`/faq/unanswered/${id}`);
        fetchUnansweredQuestions();
      } catch (error) {
        console.error('Error deleting question:', error);
      }
    }
  };

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2 bg-dark text-white min-vh-100 p-0">
          <div className="p-3 border-bottom">
            <h5 className="mb-0">Admin Panel</h5>
          </div>
          <nav className="nav flex-column p-3">
            <button
              className={`nav-link text-start border-0 bg-transparent text-white ${
                activeTab === 'faqs' ? 'active bg-primary' : ''
              }`}
              onClick={() => setActiveTab('faqs')}
            >
              <i className="bi bi-question-circle me-2"></i>
              FAQs Management
            </button>
            <button
              className={`nav-link text-start border-0 bg-transparent text-white ${
                activeTab === 'unanswered' ? 'active bg-primary' : ''
              }`}
              onClick={() => setActiveTab('unanswered')}
            >
              <i className="bi bi-chat-square-dots me-2"></i>
              Unanswered Questions
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10 p-4">
          {activeTab === 'faqs' && (
            <div>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>FAQs Management</h2>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setEditingFaq(null);
                    setFormData({ question: '', answer: '', category: '' });
                    setShowModal(true);
                  }}
                >
                  <i className="bi bi-plus-lg me-2"></i>
                  Add New FAQ
                </button>
              </div>

              {loading ? (
                <div className="text-center">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead className="table-dark">
                      <tr>
                        <th>Question</th>
                        <th>Category</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {faqs.map((faq) => (
                        <tr key={faq._id}>
                          <td>{faq.question}</td>
                          <td>
                            <span className="badge bg-secondary">{faq.category}</span>
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={() => handleEdit(faq)}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(faq._id)}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'unanswered' && (
            <div>
              <h2 className="mb-4">Unanswered Questions</h2>
              
              {loading ? (
                <div className="text-center">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : (
                <div className="row">
                  {unansweredQuestions.map((question) => (
                    <div key={question._id} className="col-md-6 mb-3">
                      <div className="card">
                        <div className="card-body">
                          <p className="card-text">{question.question}</p>
                          <div className="d-flex justify-content-between align-items-center">
                            <small className="text-muted">
                              {new Date(question.timestamp).toLocaleDateString()}
                            </small>
                            <div>
                              {!question.resolved && (
                                <button
                                  className="btn btn-sm btn-success me-2"
                                  onClick={() => markAsResolved(question._id)}
                                >
                                  Mark Resolved
                                </button>
                              )}
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => deleteUnansweredQuestion(question._id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          {question.resolved && (
                            <span className="badge bg-success mt-2">Resolved</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingFaq ? 'Edit FAQ' : 'Add New FAQ'}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Question</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={formData.question}
                      onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Answer</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      value={formData.answer}
                      onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Category</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      list="categories"
                      required
                    />
                    <datalist id="categories">
                      {categories.map((category, index) => (
                        <option key={index} value={category} />
                      ))}
                    </datalist>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingFaq ? 'Update' : 'Add'} FAQ
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;