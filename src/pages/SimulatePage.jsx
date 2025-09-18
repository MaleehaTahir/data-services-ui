import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Play } from 'lucide-react';
import Lottie from 'lottie-react';
import botAnim from '../assets/expm-ai-robot2.json';
import '../styles.css';
import bgImage from '../assets/expm2.png';
import { 
  simulationService, 
  utils, 
  DEFAULT_SIMULATION_FORM 
} from '../components';

function SimulatePage() {
  const navigate = useNavigate();
  const modalRef = useRef();

  const [form, setForm] = useState(DEFAULT_SIMULATION_FORM);

  // Test API call on component mount
  useEffect(() => {
    const testApiCall = async () => {
      try {
        console.log('Testing API call with default form data:', DEFAULT_SIMULATION_FORM);
        const response = await simulationService.runSimulation(DEFAULT_SIMULATION_FORM);
        console.log('Test API call successful:', response);
      } catch (error) {
        console.error('Test API call failed:', error);
      }
    };
    
    testApiCall(); // Test API call on component mount
  }, []);

  const [chatOpen, setChatOpen] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Error Code: AZURE_OPENAI_CONNECTION_FAILED" }
  ]);

  const handleSend = () => {
    if (!userInput.trim()) return;
    setMessages((prev) => [...prev, { sender: 'user', text: userInput }]);
    setUserInput('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: "Error Code: AZURE_OPENAI_CONNECTION_FAILED" }
      ]);
    }, 500);
  };

  const chatRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (chatRef.current && !chatRef.current.contains(event.target)) {
        setChatOpen(false);
      }
    }

    if (chatOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [chatOpen]);

  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const downloadRef = useRef(null);
  
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        downloadRef.current &&
        !downloadRef.current.contains(event.target)
      ) {
        setDownloadMenuOpen(false);
      }
    }
    
    if (downloadMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [downloadMenuOpen]);

  useEffect(() => {
    if (downloadMenuOpen && downloadRef.current) {
        downloadRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [downloadMenuOpen]);
  
  const [calcsAll, setCalcsAll] = useState(null);
  const [calcs1Year, setCalcs1Year] = useState(null);
  const [statusModal, setStatusModal] = useState({
    show: false,
    message: '',
    isError: false,
    isLoading: false,
    payload: null, // summary
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target) &&
        statusModal.show &&
        !statusModal.isLoading
      ) {
        setStatusModal((prev) => ({
            ...prev,
            show: false,
            message: '',
            isError: false,
            isLoading: false,
            }));
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [statusModal]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('Form data being sent:', form);

    setStatusModal({
      show: true,
      message: 'Running simulation...',
      isError: false,
      isLoading: true,
      payload: null,
    });

    try {
      console.log('About to call simulationService.runSimulation with form:', form);
      const res = await simulationService.runSimulation(form);
      
      console.log('API Response:', res);
      console.log('Response structure:', {
        logs: res?.logs,
        calcs_all: res?.logs?.calcs_all,
        calcs_1_year: res?.logs?.calcs_1_year,
        summary: res?.logs?.summary
      });

      setCalcsAll(res?.logs?.calcs_all || null);
      setCalcs1Year(res?.logs?.calcs_1_year || null);

      setStatusModal({
        show: true,
        message: 'Simulation completed successfully!',
        isError: false,
        isLoading: false,
        payload: res?.logs?.summary || null,
      });
    } catch (err) {
      console.error('Simulation error:', err);
      console.error('Error response:', err.response);
      const errorMsg = err.response?.data?.detail || err.message || 'Simulation failed';

      setStatusModal({
        show: true,
        message: errorMsg,
        isError: true,
        isLoading: false,
        payload: null,
      });
    }
  };

  const handleDownload = (format) => {
    const data = {
        summary: statusModal.payload,
        calcs_all: calcsAll,
        calcs_1_year: calcs1Year,
    };

    if (!data.summary) return;

    if (format === 'json') {
        utils.downloadFile(data, 'simulation_output.json', 'application/json');
    } else if (format === 'csv') {
        const flatten = (obj) =>
        Object.entries(obj)
            .map(([key, value]) => `${key},${value}`)
            .join('\n');

        const csvContent = `Summary\n${flatten(data.summary)}\n\nAll Years\n${flatten(data.calcs_all)}\n\n1-Year\n${flatten(data.calcs_1_year)}`;

        utils.downloadFile(csvContent, 'simulation_output.csv', 'text/csv;charset=utf-8;');
    }

    setDownloadMenuOpen(false); // close menu after download
  };

  return (
    <div className="sim-page-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <h1 className="sim-main-heading">CPR Simulation Model</h1>
      <button onClick={() => navigate('/')} className="sim-back-button">
        ⬅ Back to Home
      </button>

      <div className="sim-panel">
        {/* Left: Form */}
        <div className="sim-panel-left">
          <h2 className="sim-title">Input Parameters:</h2>
          <div className="sim-form-box">
            <form onSubmit={handleSubmit} className="sim-form">
              {Object.entries(form).map(([key, value]) => (
                <div key={key} className="sim-form-group">
                  <label className="sim-label">
                    {key.replaceAll('_', ' ')}:
                    {typeof value === 'boolean' ? (
                      <input
                        type="checkbox"
                        name={key}
                        checked={value}
                        onChange={handleChange}
                        className="sim-checkbox"
                      />
                    ) : (
                      <input
                        type={key.includes('Date') ? 'date' : 'text'}
                        name={key}
                        value={value}
                        onChange={handleChange}
                        className="sim-input"
                      />
                    )}
                  </label>
                </div>
              ))}
              <button type="submit" className="sim-submit-button">
                <Play size={16} style={{ marginRight: '6px' }} />
                Run Simulation
              </button>
            </form>
          </div>
        </div>

        {/* Right: Placeholder Panels */}
        <div className="sim-panel-right">
        <div className="sim-box-placeholder">
            <h4>All Years</h4>
            {calcsAll ? (
            <ul>
                {Object.entries(calcsAll).map(([key, value]) => (
                <li key={key}>
                    <strong>{key}:</strong> {String(value)}
                </li>
                ))}
            </ul>
            ) : (
            <p>No data yet.</p>
            )}
        </div>

        <div className="sim-box-placeholder">
            <h4>1-Year</h4>
            {calcs1Year ? (
            <ul>
                {Object.entries(calcs1Year).map(([key, value]) => (
                <li key={key}>
                    <strong>{key}:</strong> {String(value)}
                </li>
                ))}
            </ul>
            ) : (
            <p>No data yet.</p>
            )}
        </div>

        {/* Download Wrapper */}
        {statusModal.payload && (
            <div className="sim-download-wrapper" ref={downloadRef}>
            <button
                className="sim-download-button"
                onClick={() => setDownloadMenuOpen((prev) => !prev)}
            >
                <Download size={16} style={{ marginRight: '6px' }} />
                Download Output ▼
            </button>
            {downloadMenuOpen && (
                <div className="sim-download-menu">
                <button onClick={() => handleDownload('csv')}>Download as CSV</button>
                <button onClick={() => handleDownload('json')}>Download as JSON</button>
                </div>
            )}
            </div>
        )}
        </div>      
      </div>

      {/* Status Modal */}
      {statusModal.show && (
        <div className="sim-status-modal">
          <div
            className={`sim-status-box ${statusModal.isError ? 'error' : 'success'}`}
            ref={modalRef}
          >
            {statusModal.isLoading && <div className="sim-spinner"></div>}

            <div>
              <div>{statusModal.message}</div>

              {!statusModal.isLoading && statusModal.payload && (
                <div className="sim-summary-list">
                  <h4>Summary</h4>
                  <ul>
                    {Object.entries(statusModal.payload).map(([key, value]) => (
                      <li key={key}>
                        <strong>{key}:</strong> {String(value)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    {/* Lottie Chatbot + Message Panel */}
    <div className="sim-chatbot-container">
      {/* Bot animation button */}
      <button
        type="button"
        className="sim-chatbot-toggle"
        onClick={() => setChatOpen((prev) => !prev)}
        aria-label="Ask Assistant"
      >
        <Lottie animationData={botAnim} loop autoplay style={{ width: 160, height: 160 }} />
      </button>

      {/* Chat window above the bot */}
      {chatOpen && (
        <div className="sim-chatbot-panel" ref={chatRef}>
          <div className="sim-chatbot-header">
            <strong>Ask CPR Assistant</strong>
            <button onClick={() => setChatOpen(false)}>✖</button>
          </div>
          <div className="sim-chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-msg ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>
          <input
            className="sim-chatbot-input"
            placeholder="Ask a question..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
        </div>
      )}
    </div>
    </div>
  );
}

export default SimulatePage;