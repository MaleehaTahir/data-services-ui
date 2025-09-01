// Components
export { default as Header } from './layout/Header';
export { default as Footer } from './layout/Footer';
export { default as Chatbot } from './common/Chatbot';
export { default as Modal } from './ui/Modal';
export { default as Button } from './ui/Button';
export { default as Input } from './ui/Input';
export { default as Card } from './ui/Card';

// Hooks
export { useClickOutside, useLocalStorage, useModal } from '../hooks/useClickOutside';
export { useChatbot } from '../hooks/useChatbot';

// Utils
export { apiService, utils } from '../utils';

// Constants
export { 
  APP_CONFIG, 
  SERVICE_STATUS, 
  ROUTES, 
  DEFAULT_SIMULATION_FORM, 
  CHATBOT_MESSAGES 
} from '../constants';

// Services
export { simulationService, userService } from '../services/api';

// Context
export { AppProvider, useApp } from '../context/AppContext';

// Types
export { TYPES } from '../types';
