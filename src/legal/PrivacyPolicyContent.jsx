import React from 'react';

export default function PrivacyPolicyContent() {
  return (
    <>
      <h2>Privacy Policy</h2>
      <p><strong>Last updated:</strong> 22 August 2025</p>

      <h3>1. Scope</h3>
      <p>This policy explains how the Aspen Portal processes personal data about users of the Service.</p>

      <h3>2. What We Collect</h3>
      <ul>
        <li>Account info (name, email, role) from SSO/identity provider.</li>
        <li>Usage logs (timestamps, pages viewed, feature usage, error reports).</li>
        <li>Operational telemetry (IP address, device/browser metadata) for performance and security.</li>
      </ul>

      <h3>3. How We Use Data</h3>
      <ul>
        <li>To provide, secure, and improve the Service.</li>
        <li>To investigate incidents and ensure compliance.</li>
        <li>To generate anonymised statistics to improve user experience.</li>
      </ul>

      <h3>4. Legal Bases</h3>
      <p>Processing is based on legitimate interests and fulfilling contractual obligations.</p>

      <h3>5. Sharing</h3>
      <ul>
        <li>With authorised Aspen personnel and processors under contract.</li>
        <li>With authorities where required by law.</li>
      </ul>

      <h3>6. Retention</h3>
      <p>Personal data is retained only as long as necessary and per Aspen retention policies.</p>

      <h3>7. Security</h3>
      <p>We apply administrative, technical, and physical safeguards appropriate to the data.</p>

      <h3>8. Your Choices</h3>
      <ul>
        <li>Access, correction, or deletion requests via internal service channels.</li>
        <li>Some telemetry is essential for security and cannot be disabled.</li>
      </ul>

      <h3>9. International Transfers</h3>
      <p>Where data is transferred internationally, appropriate safeguards are applied.</p>

      <h3>10. Contact</h3>
      <p>For privacy queries, contact Aspen’s privacy team via internal channels.</p>
    </>
  );
}
