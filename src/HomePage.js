import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles.css';
import logo from './assets/aspen-logo-white.png';
import bgImage from './assets/sky1.jpeg';
import Lottie from 'lottie-react';
import orbAnim from './assets/bot-2.json';
import { Rocket, FileText, FileBox, BookOpenText, Globe } from 'lucide-react';
import LegalTermsContent from './legal/LegalTermsContents';
import PrivacyPolicyContent from './legal/PrivacyPolicyContent';

function HomePage() {
  const [showPanel, setShowPanel] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const panelRef = useRef(null);
  const chatbotRef = useRef(null);
  const menuRef = useRef(null);
  const [popupVisible, setPopupVisible] = useState(false);

  // Modal state for legal/privacy
  const [legalOpen, setLegalOpen] = useState(false);
  const [legalWhich, setLegalWhich] = useState('terms'); // 'terms' | 'privacy'
  const legalRef = useRef(null);


  const services = [
    { title: 'Run CPR Simulation', description: 'Launch the CPR simulation runner', route: '/simulate', status: 'ready' },
    { title: 'Loss Runs', description: 'Feature in progress', route: '/loss-runs', status: 'in-progress' },
  ];

  const infoItems = [
    { title: 'Getting Started', icon: <Rocket size={40} strokeWidth={1.5} />, buttonText: 'Launch', showPopup: true },
    { title: 'Documentation', icon: <FileText size={40} strokeWidth={1.5} />, buttonText: 'View', showPopup: true },
    { title: 'Services Available', icon: <FileBox size={40} strokeWidth={1.5}/>, stat: services.length },
    { title: 'Guides', icon: <BookOpenText size={40} strokeWidth={1.5}/>, buttonText: 'Open', showPopup: true },
  ];

  const filteredServices = services.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Lock body scroll when a panel/modal is open
  useEffect(() => {
    document.body.style.overflow = (showPanel || legalOpen) ? 'hidden' : 'auto';
  }, [showPanel, legalOpen]);

  // Focus trap + ESC for dashboard
  useEffect(() => {
    if (showPanel && panelRef.current) {
      const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
      const focusable = panelRef.current.querySelectorAll(focusableSelectors);
      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];
      const handleTab = (e) => {
        if (e.key === 'Tab') {
          if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
          else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
        } else if (e.key === 'Escape') { setShowPanel(false); }
      };
      document.addEventListener('keydown', handleTab);
      firstEl?.focus();
      return () => document.removeEventListener('keydown', handleTab);
    }
  }, [showPanel]);

  // Close top-right menu on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false);
    };
    if (showMenu) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  // ESC + focus when legal modal opens
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setLegalOpen(false); };
    if (legalOpen) {
      document.addEventListener('keydown', onKey);
      setTimeout(() => {
        const el = legalRef.current?.querySelector('button, [href], [tabindex="0"]');
        el?.focus();
      }, 0);
    }
    return () => document.removeEventListener('keydown', onKey);
  }, [legalOpen]);

  // Chatbot
  const [chatOpen, setChatOpen] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([{ sender: 'bot', text: 'Hi! Ask me about our services.' }]);

  const handleSend = () => {
    if (!userInput.trim()) return;
    const input = userInput.toLowerCase();
    setMessages((prev) => [...prev, { sender: 'user', text: userInput }]);
    setUserInput('');
    let reply = "Sorry, I'm still learning.";
    if (input.includes('simulate')) reply = 'The "Run Simulation" service lets you execute model runs.';
    if (input.includes('loss')) reply = 'The "Loss Runs" service is currently in progress.';
    if (input.includes('contact')) reply = 'You can reach the data team using the "Contact Data Team" button.';
    if (input.includes('about')) reply = 'This portal helps you run simulations and explore risk data.';
    setTimeout(() => setMessages((prev) => [...prev, { sender: 'bot', text: reply }]), 500);
  };

  const resetChat = () => {
    setChatOpen(false);
    setMessages([{ sender: 'bot', text: 'Hi! Ask me about our services.' }]);
  };

  // Helper to open modal on specific content
  const openLegal = (which) => { setLegalWhich(which); setLegalOpen(true); };

  return (
    <div className="homepage-wrapper">
      {/* Top Navigation */}
      <div className="top-banner">
        <img src={logo} alt="Logo" className="banner-logo" />
        <div className="menu-wrapper" ref={menuRef}>
          <button className="ellipsis-button" onClick={() => setShowMenu((p) => !p)} aria-label="Menu">
            &#x22EE;
          </button>
          {showMenu && (
            <div className="dropdown-menu">
              <button onClick={() => setPopupVisible(true)}>Contact Data Team</button>
              <button onClick={() => setPopupVisible(true)}>About</button>
            </div>
          )}
        </div>
      </div>

      {/* Middle Hero Section */}
      <div className="hero-section" style={{ backgroundImage: `url(${bgImage})` }}>
        <div className="hero-content">
          <button className="space-button" onClick={() => setShowPanel(true)}>Aspen Data Services →</button>
          <p className="tagline">Where Data Meets Possibility.</p>
        </div>
      </div>

      {/* Bottom Info Section */}
      <div className="info-panels">
        {infoItems.map((item, index) => (
          <div key={index} className="info-panel-card">
            <div className="info-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            {item.stat !== undefined ? (
              <div className="info-stat">{item.stat}</div>
            ) : (
              <button className="info-button" onClick={() => item.showPopup && setPopupVisible(true)}>
                {item.buttonText}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Dashboard Modal */}
      {showPanel && (
        <div
          className="dashboard-overlay"
          onClick={(e) => { if (e.target.classList.contains('dashboard-overlay')) setShowPanel(false); }}
        >
          <div className="dashboard-panel fade-in" ref={panelRef} role="dialog" aria-modal="true">
            <button className="close-button" onClick={() => setShowPanel(false)}>×</button>
            <div className="dashboard-header">
              <h2>Aspen Portal</h2>
              <p>Choose a service to continue</p>
              <input
                type="text"
                placeholder="Search services..."
                className="dashboard-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="dashboard-links">
              {filteredServices.map((service) => (
                <div
                  key={service.title}
                  className={`dashboard-card ${service.status === 'in-progress' ? 'in-progress-card' : ''}`}
                  onClick={() => service.status === 'ready' ? navigate(service.route) : alert(`${service.title} is currently in progress.`)}
                  tabIndex={0}
                >
                  <div className="card-header">
                    <h3>{service.title}</h3>
                    {service.status === 'in-progress' && <span className="status-badge">In Progress</span>}
                  </div>
                  <p>{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Chatbot (unchanged) */}
      <div className="chatbot-container">
        {!chatOpen && (
          <button type="button" className="chatbot-toggle" onClick={() => setChatOpen(true)} aria-label="Open chatbot">
            <Lottie animationData={orbAnim} loop autoplay style={{ width: 60, height: 60 }} />
          </button>
        )}
        {chatOpen && (
          <div className="chatbot-overlay" onClick={(e) => { if (chatbotRef.current && !chatbotRef.current.contains(e.target)) resetChat(); }}>
            <div className="chatbot-panel" ref={chatbotRef}>
              <div className="chatbot-header">
                <span>Ask Aspen Assistant</span>
                <button type="button" onClick={resetChat}>✖</button>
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

      {/* Coming Soon Popup */}
      {popupVisible && (
        <div className="popup-overlay" onClick={() => setPopupVisible(false)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <p>🚧 Coming Soon!</p>
          </div>
        </div>
      )}

      {legalOpen && (
        <div
          className="legal-overlay"
          onClick={(e) => { if (e.target.classList.contains('legal-overlay')) setLegalOpen(false); }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div className="legal-panel" ref={legalRef}>
            <div className="legal-header">
              <div style={{ fontWeight: 600 }}>
                {legalWhich === 'terms' ? 'Legal Terms' : 'Privacy Policy'}
              </div>
              <button className="legal-close" onClick={() => setLegalOpen(false)} aria-label="Close legal dialog">×</button>
            </div>

            <div className="legal-content" id="legal-modal-title">
              {legalWhich === 'terms' ? <LegalTermsContent /> : <PrivacyPolicyContent />}
            </div>
          </div>
        </div>
      )}

      {/* Footer: buttons open popup (not routes) */}
      <div className="footer-legal-panel">
        <div className="footer-links">
          <button
            type="button"
            className="footer-button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); openLegal('terms'); }}
          >
            Legal Terms
          </button>
          <button
            type="button"
            className="footer-button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); openLegal('privacy'); }}
          >
            Privacy Policy
          </button>
        </div>
        <a
          className="footer-logo-link"
          href="https://www.aspen.co"
          target="_blank"
          rel="noopener noreferrer"
          title="Visit our website"
        >
          <Globe size={28} strokeWidth={1.5}/>
        </a>
      </div>
    </div>
  );
}

export default HomePage;


