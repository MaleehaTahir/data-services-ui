import React, { useRef, useEffect } from 'react';
import Lottie from 'lottie-react';
import orbAnim from '../../assets/bot-2.json';

const Chatbot = ({ messages, onSend, onClose, isOpen, userInput, setUserInput }) => {
  const chatbotRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (chatbotRef.current && !chatbotRef.current.contains(e.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleSend = () => {
    if (!userInput.trim()) return;
    onSend(userInput);
  };

  return (
    <div className="chatbot-container">
      {!isOpen && (
        <button type="button" className="chatbot-toggle" onClick={() => onClose(false)} aria-label="Open chatbot">
          <Lottie animationData={orbAnim} loop autoplay style={{ width: 60, height: 60 }} />
        </button>
      )}
      {isOpen && (
        <div className="chatbot-overlay" onClick={(e) => { if (chatbotRef.current && !chatbotRef.current.contains(e.target)) onClose(); }}>
          <div className="chatbot-panel" ref={chatbotRef}>
            <div className="chatbot-header">
              <span>Ask Aspen Assistant</span>
              <button type="button" onClick={onClose}>✖</button>
            </div>
            <div className="chatbot-messages">
              {messages.map((msg, i) => (<div key={i} className={`chatbot-msg ${msg.sender}`}>{msg.text}</div>))}
            </div>
            <input
              type="text"
              className="chatbot-input"
              value={userInput}
              placeholder="Ask me about the services..."
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
