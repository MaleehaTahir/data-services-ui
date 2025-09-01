// Type definitions for the application
// These serve as documentation and can be used with TypeScript if needed

/**
 * @typedef {Object} Service
 * @property {string} title - The service title
 * @property {string} description - The service description
 * @property {string} route - The route path
 * @property {string} status - The service status ('ready', 'in-progress', 'coming-soon')
 */

/**
 * @typedef {Object} InfoItem
 * @property {string} title - The info item title
 * @property {React.ReactNode} icon - The icon component
 * @property {string} [buttonText] - The button text
 * @property {boolean} [showPopup] - Whether to show popup on click
 * @property {number} [stat] - The stat value
 */

/**
 * @typedef {Object} ChatMessage
 * @property {string} sender - The message sender ('user' | 'bot')
 * @property {string} text - The message text
 */

/**
 * @typedef {Object} SimulationForm
 * @property {number} NumSims - Number of simulations
 * @property {number} RandomSeed - Random seed value
 * @property {string} Comments - Comments for the simulation
 * @property {string} FacRunDate - Facility run date
 * @property {string} GSRunDate - GS run date
 * @property {boolean} TimeStepCorrel_Bool - Time step correlation boolean
 * @property {boolean} NumDefaultCorrel_Bool - Number default correlation boolean
 * @property {boolean} FloorPercentiles_Bool - Floor percentiles boolean
 */

/**
 * @typedef {Object} SimulationResult
 * @property {Object} logs - The simulation logs
 * @property {Object} logs.summary - Summary data
 * @property {Object} logs.calcs_all - All years calculations
 * @property {Object} logs.calcs_1_year - 1-year calculations
 */

/**
 * @typedef {Object} StatusModal
 * @property {boolean} show - Whether the modal is shown
 * @property {string} message - The modal message
 * @property {boolean} isError - Whether it's an error modal
 * @property {boolean} isLoading - Whether it's loading
 * @property {Object} [payload] - The modal payload data
 */

/**
 * @typedef {Object} Notification
 * @property {string} id - Unique notification ID
 * @property {string} type - Notification type ('success', 'error', 'warning', 'info')
 * @property {string} message - Notification message
 * @property {string} [title] - Notification title
 */

/**
 * @typedef {Object} User
 * @property {string} id - User ID
 * @property {string} name - User name
 * @property {string} email - User email
 * @property {string[]} roles - User roles
 */

// Export types for use in JSDoc comments
export const TYPES = {
  Service: 'Service',
  InfoItem: 'InfoItem',
  ChatMessage: 'ChatMessage',
  SimulationForm: 'SimulationForm',
  SimulationResult: 'SimulationResult',
  StatusModal: 'StatusModal',
  Notification: 'Notification',
  User: 'User',
};
