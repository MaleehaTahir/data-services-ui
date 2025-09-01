// Main application exports
export { default as App } from './App';

// Pages
export { default as HomePage } from './pages/HomePage';
export { default as SimulatePage } from './pages/SimulatePage';
export { default as LegalTerms } from './pages/LegalTerms';
export { default as PrivacyPolicy } from './pages/PrivacyPolicy';

// Components (re-export from components index)
export * from './components';

// Services
export { simulationService, userService } from './services/api';

// Context
export { AppProvider, useApp } from './context/AppContext';

// Constants
export * from './constants';

// Utils
export * from './utils';

// Types
export * from './types';
