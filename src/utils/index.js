// API service functions

// Use environment variable for API URL, fallback to hardcoded URL
const base_url = process.env.REACT_APP_API_URL || 'https://sim-api-v3.wonderfulsky-c64a3fe0.uksouth.azurecontainerapps.io';

export const apiService = {
  // Simulation API
  runSimulation: async (formData) => {
    try {
      const response = await fetch(`${base_url}/simulate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(`Simulation failed: ${error.message}`);
    }
  },

  // Add more API functions here as needed
};

// Utility functions
export const utils = {
  // Download data as file
  downloadFile: (data, filename, type = 'application/json') => {
    const blob = new Blob([type === 'application/json' ? JSON.stringify(data, null, 2) : data], {
      type: type,
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },

  // Convert object to CSV
  objectToCSV: (obj) => {
    const flatten = (obj) =>
      Object.entries(obj)
        .map(([key, value]) => `${key},${value}`)
        .join('\n');
    return flatten(obj);
  },

  // Format date
  formatDate: (date) => {
    return new Date(date).toISOString().split('T')[0];
  },

  // Debounce function
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },
};
