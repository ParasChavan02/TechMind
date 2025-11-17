import React from 'react';

const TypingIndicator = () => {
  return (
    <div className="d-flex align-items-center">
      <span className="me-2 text-muted">AI is typing</span>
      <div className="d-flex">
        <div 
          className="typing-dot bg-secondary rounded-circle me-1"
          style={{ width: '8px', height: '8px' }}
        ></div>
        <div 
          className="typing-dot bg-secondary rounded-circle me-1"
          style={{ width: '8px', height: '8px' }}
        ></div>
        <div 
          className="typing-dot bg-secondary rounded-circle"
          style={{ width: '8px', height: '8px' }}
        ></div>
      </div>
    </div>
  );
};

export default TypingIndicator;