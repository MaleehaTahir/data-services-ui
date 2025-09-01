# Aspen Data Services - React Application

A modern React application for running CPR simulations and data services.

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── common/          # Common components used across pages
│   │   └── Chatbot.jsx
│   ├── layout/          # Layout components
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   ├── ui/              # Basic UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   └── Card.jsx
│   └── forms/           # Form-specific components
├── pages/               # Page components
│   ├── HomePage.jsx
│   ├── SimulatePage.jsx
│   ├── LegalTerms.jsx
│   └── PrivacyPolicy.jsx
├── hooks/               # Custom React hooks
│   ├── useClickOutside.js
│   └── useChatbot.js
├── services/            # API services
│   └── api.js
├── utils/               # Utility functions
│   └── index.js
├── constants/           # Application constants
│   └── index.js
├── context/             # React context for state management
│   └── AppContext.js
├── types/               # Type definitions (JSDoc)
│   └── index.js
├── assets/              # Static assets
│   ├── images/
│   └── animations/
└── legal/               # Legal content components
    ├── LegalTermsContents.jsx
    └── PrivacyPolicyContent.jsx
```

## Key Features

### Component Architecture
- **Modular Components**: Reusable components organized by purpose
- **Layout Components**: Header, Footer for consistent layout
- **UI Components**: Basic building blocks (Button, Input, Modal, Card)
- **Page Components**: Main page components

### State Management
- **React Context**: Global state management with AppContext
- **Custom Hooks**: Reusable logic (useClickOutside, useChatbot, etc.)
- **Local State**: Component-specific state management

### API Integration
- **Centralized API Service**: Axios-based API client with interceptors
- **Service Modules**: Organized by feature (simulationService, userService)
- **Error Handling**: Consistent error handling across API calls

### Utilities
- **Download Functions**: File download utilities
- **Data Conversion**: CSV/JSON conversion utilities
- **Date Formatting**: Date utility functions
- **Debouncing**: Performance optimization utilities

### Constants
- **Configuration**: App configuration constants
- **Routes**: Route definitions
- **Status Types**: Service status constants
- **Default Values**: Form default values

## Best Practices Implemented

1. **Separation of Concerns**: Clear separation between UI, logic, and data
2. **Reusability**: Components and hooks designed for reuse
3. **Maintainability**: Organized folder structure for easy navigation
4. **Scalability**: Modular architecture for easy feature addition
5. **Performance**: Custom hooks for optimized re-renders
6. **Error Handling**: Consistent error handling patterns
7. **Type Safety**: JSDoc type definitions for better development experience

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Development Guidelines

### Adding New Components
1. Create component in appropriate directory under `components/`
2. Export from `components/index.js`
3. Use JSDoc for type documentation

### Adding New Pages
1. Create page component in `pages/`
2. Add route in `App.js`
3. Update constants if needed

### Adding New API Services
1. Create service function in `services/api.js`
2. Add error handling
3. Update constants if needed

### Adding New Hooks
1. Create hook in `hooks/`
2. Export from `components/index.js`
3. Document with JSDoc

## Dependencies

- React 19.1.0
- React Router DOM 7.7.0
- Axios 1.11.0
- Lucide React 0.536.0
- Lottie React 2.4.1

## Environment Variables

Create a `.env` file in the root directory:

```
REACT_APP_API_URL=http://localhost:8080
```
