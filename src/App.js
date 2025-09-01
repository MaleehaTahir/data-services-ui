import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SimulatePage from './pages/SimulatePage';
import LegalTerms from './pages/LegalTerms';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { AppProvider } from './context/AppContext';
import './styles.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/legal" element={<LegalTerms />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/simulate" element={<SimulatePage />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;