import React from 'react';
import { Globe } from 'lucide-react';

const Footer = ({ onLegalTermsClick, onPrivacyPolicyClick }) => {
  return (
    <div className="footer-legal-panel">
      <div className="footer-links">
        <button
          type="button"
          className="footer-button"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onLegalTermsClick(); }}
        >
          Legal Terms
        </button>
        <button
          type="button"
          className="footer-button"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onPrivacyPolicyClick(); }}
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
  );
};

export default Footer;
