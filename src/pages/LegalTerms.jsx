import React from 'react';
import { Link } from 'react-router-dom';
import LegalTermsContent from '../legal/LegalTermsContents'; 

export default function LegalTerms() {
  return (
    <main className="legal-shell">
      <div className="legal-card">
        <header className="legal-header-row">
          <h1>Legal Terms</h1>
          <span className="legal-updated">Last updated: 22 August 2025</span>
        </header>
        <section className="legal-content">
          <LegalTermsContent />
        </section>
        <footer className="legal-footer-row">
          <Link to="/" className="legal-link-btn">← Back to Home</Link>
          <Link to="/privacy" className="legal-link-btn">View Privacy Policy →</Link>
        </footer>
      </div>
    </main>
  );
}
