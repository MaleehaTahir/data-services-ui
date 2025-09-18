// Application constants
export const APP_CONFIG = {
  API_BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  APP_NAME: 'Aspen Data Services',
  VERSION: '1.0.0',
};

// Service statuses
export const SERVICE_STATUS = {
  READY: 'ready',
  IN_PROGRESS: 'in-progress',
  COMING_SOON: 'coming-soon',
};

// Routes
export const ROUTES = {
  HOME: '/',
  SIMULATE: '/simulate',
  LEGAL: '/legal',
  PRIVACY: '/privacy',
  LOSS_RUNS: '/loss-runs',
};

// Default form values
export const DEFAULT_SIMULATION_FORM = {
  NumSims: 1000,
  RandomSeed: 42,
  Comments: 'React test run',
  FacRunDate: '2024-10-01',
  GSRunDate: '2024-07-01',
  TimeStepCorrel_Bool: true,
  NumDefaultCorrel_Bool: true,
  FloorPercentiles_Bool: true,
};

// Chatbot messages
export const CHATBOT_MESSAGES = {
  WELCOME: 'Hi! Ask me about our services.',
  DEFAULT_RESPONSE: "Sorry, I'm still learning.",
  SIMULATION_INFO: 'The "Run Simulation" service lets you execute model runs.',
  LOSS_RUNS_INFO: 'The "Loss Runs" service is currently in progress.',
  CONTACT_INFO: 'You can reach the data team using the "Contact Data Team" button.',
  ABOUT_INFO: 'This portal helps you run simulations and explore risk data.',
};
