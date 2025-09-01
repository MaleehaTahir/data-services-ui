import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles.css';
import bgImage from '../assets/sky1.jpeg';
import { Rocket, FileText, FileBox, BookOpenText } from 'lucide-react';
import LegalTermsContent from '../legal/LegalTermsContents';
import PrivacyPolicyContent from '../legal/PrivacyPolicyContent';
import { 
  Header, 
  Footer, 
  Chatbot, 
  Modal,
  useChatbot,
  SERVICE_STATUS,
  CHATBOT_MESSAGES
} from '../components';

function HomePage() {
  const [showPanel, setShowPanel] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const panelRef = useRef(null);
  const [popupVisible, setPopupVisible] = useState(false);

  // Modal state for legal/privacy
  const [legalOpen, setLegalOpen] = useState(false);
  const [legalWhich, setLegalWhich] = useState('terms'); // 'terms' | 'privacy'
  const legalRef = useRef(null);

  // Use custom chatbot hook
  const {
    messages,
    isOpen: chatOpen,
    userInput,
    setUserInput,
    sendMessage,
    closeChat
  } = useChatbot([{ sender: 'bot', text: CHATBOT_MESSAGES.WELCOME }]);

  const services = [
    { title: 'Run CPR Simulation', description: 'Launch the CPR simulation runner', route: '/simulate', status: SERVICE_STATUS.READY },
    { title: 'Loss Runs', description: 'Feature in progress', route: '/loss-runs', status: SERVICE_STATUS.IN_PROGRESS },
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

  // Helper to open modal on specific content
  const openLegal = (which) => { setLegalWhich(which); setLegalOpen(true); };

  return (
    <div className="homepage-wrapper">
      {/* Top Navigation */}
      <Header 
        onContactClick={() => setPopupVisible(true)}
        onAboutClick={() => setPopupVisible(true)}
      />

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
      <Modal 
        isOpen={showPanel}
        onClose={() => setShowPanel(false)}
        className="dashboard-overlay"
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
      </Modal>

      {/* Chatbot */}
      <Chatbot
        messages={messages}
        onSend={sendMessage}
        onClose={closeChat}
        isOpen={chatOpen}
        userInput={userInput}
        setUserInput={setUserInput}
      />

      {/* Coming Soon Popup */}
      <Modal 
        isOpen={popupVisible}
        onClose={() => setPopupVisible(false)}
        className="popup-overlay"
      >
        <div className="popup-box">
          <p>🚧 Coming Soon!</p>
        </div>
      </Modal>

      {/* Legal Modal */}
      <Modal 
        isOpen={legalOpen}
        onClose={() => setLegalOpen(false)}
        className="legal-overlay"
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
      </Modal>

      {/* Footer */}
      <Footer 
        onLegalTermsClick={() => openLegal('terms')}
        onPrivacyPolicyClick={() => openLegal('privacy')}
      />
    </div>
  );
}

export default HomePage;


