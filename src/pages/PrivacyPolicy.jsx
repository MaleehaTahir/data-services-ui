import React from 'react';
import { Link } from 'react-router-dom';
import PrivacyPolicyContent from '../legal/PrivacyPolicyContent';

export default function PrivacyPolicy() {
  return (
    <main className="legal-shell">
      <div className="legal-card">
        <header className="legal-header-row">
          <h1>Privacy Policy</h1>
          <span className="legal-updated">Last updated: 22 August 2025</span>
        </header>
        <section className="legal-content">
          <PrivacyPolicyContent />
        </section>
        <footer className="legal-footer-row">
          <Link to="/" className="legal-link-btn">← Back to Home</Link>
          <Link to="/legal" className="legal-link-btn">View Legal Terms →</Link>
        </footer>
      </div>
    </main>
  );
}
