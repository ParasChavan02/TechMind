import React, { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import TypingIndicator from './TypingIndicator';

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load chat history on component mount
  useEffect(() => {
    loadChatHistory();
  }, []);

  const loadChatHistory = async () => {
    try {
      setIsLoadingHistory(true);
      const response = await api.get('/chat/history');
      
      if (response.data.messages && response.data.messages.length > 0) {
        setMessages(response.data.messages);
      } else {
        // If no history, show welcome message
        setMessages([
          {
            id: 1,
            text: "Hello! I'm TechMinds AI, your college enquiry assistant. How can I help you today?",
            sender: 'bot',
            timestamp: new Date()
          }
        ]);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
      // Show welcome message on error
      setMessages([
        {
          id: 1,
          text: "Hello! I'm TechMinds AI, your college enquiry assistant. How can I help you today?",
          sender: 'bot',
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: input.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await api.post('/chat', {
        message: userMessage.text
      });

      const botMessage = {
        id: Date.now() + 1,
        text: response.data.response,
        sender: 'bot',
        timestamp: new Date(),
        confidence: response.data.confidence,
        source: response.data.source,
        category: response.data.category
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "I'm sorry, I'm having trouble processing your request right now. Please try again later.",
        sender: 'bot',
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const handleClearHistory = async () => {
    if (window.confirm('Are you sure you want to clear your chat history? This action cannot be undone.')) {
      try {
        await api.delete('/chat/history');
        setMessages([
          {
            id: Date.now(),
            text: "Hello! I'm TechMinds AI, your college enquiry assistant. How can I help you today?",
            sender: 'bot',
            timestamp: new Date()
          }
        ]);
      } catch (error) {
        console.error('Error clearing chat history:', error);
        alert('Failed to clear chat history. Please try again.');
      }
    }
  };

  return (
    <div className="d-flex flex-column h-100 bg-dark-custom">
      {/* Chat Header */}
      <div className="navbar-dark-custom text-white p-3 border-bottom border-dark-custom">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <div className="bg-white btn-gradient-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                 style={{ width: '40px', height: '40px' }}>
              <i className="bi bi-robot fs-5 text-white"></i>
            </div>
            <div>
              <h5 className="mb-0 text-white">TechMinds AI Assistant</h5>
              <small className="text-white-50">
                <i className="bi bi-circle-fill text-success me-1" style={{fontSize: '0.5rem'}}></i>
                Online
              </small>
            </div>
          </div>
          <button
            className="btn btn-sm btn-outline-light"
            onClick={handleClearHistory}
            title="Clear chat history"
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-grow-1 overflow-auto p-3 bg-dark-custom">
        {isLoadingHistory ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            <div className="text-center">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted-custom">Loading your chat history...</p>
            </div>
          </div>
        ) : (
        <div className="messages-container">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`d-flex mb-3 fade-in-up ${
                message.sender === 'user' ? 'justify-content-end' : 'justify-content-start'
              }`}
            >
              <div
                className={`message-bubble p-3 rounded-3 position-relative ${
                  message.sender === 'user'
                    ? 'chat-message-user ms-2 ms-md-5'
                    : message.isError
                    ? 'bg-danger text-white me-2 me-md-5'
                    : 'chat-message-bot me-2 me-md-5'
                }`}
                style={{ maxWidth: '85%' }}
              >
                <div className="message-text">{message.text}</div>
                <div className="d-flex align-items-center justify-content-between mt-2 flex-wrap">
                  <small 
                    className={`opacity-75 ${
                      message.sender === 'user' || message.isError ? 'text-white-50' : 'text-muted-custom'
                    }`}
                  >
                    {formatTime(message.timestamp)}
                  </small>
                  {message.sender === 'bot' && message.confidence !== undefined && (
                    <div className="d-flex align-items-center flex-wrap mt-1 mt-md-0">
                      {message.source && (
                        <span className="badge bg-secondary me-2 mb-1" style={{ fontSize: '0.7em' }}>
                          {message.source}
                        </span>
                      )}
                      {message.category && (
                        <span className="badge bg-info text-dark mb-1" style={{ fontSize: '0.7em' }}>
                          {message.category}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="d-flex justify-content-start mb-3">
              <div className="chat-message-bot p-3 rounded-3 me-2 me-md-5">
                <TypingIndicator />
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-dark-secondary border-top border-dark-custom">
        <div className="input-group">
          <textarea
            className="form-control form-control-dark"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            rows="1"
            style={{ 
              resize: 'none',
              minHeight: '40px',
              maxHeight: '120px'
            }}
            disabled={isLoading}
          />
          <button
            className="btn btn-gradient-primary"
            onClick={handleSendMessage}
            disabled={!input.trim() || isLoading}
          >
            {isLoading ? (
              <span className="spinner-border spinner-border-sm" role="status">
                <span className="visually-hidden">Loading...</span>
              </span>
            ) : (
              <i className="bi bi-send-fill"></i>
            )}
          </button>
        </div>
        <div className="text-center mt-2">
          <small className="text-muted-custom">
            <i className="bi bi-shield-check me-1"></i>
            Your conversations are secure and private
          </small>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;