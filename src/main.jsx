import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Global Execution Context Orchestrators
import { AuthProvider } from './context/authContext';
import { ThemeProvider } from './context/ThemeContext';

// Application Baseline Stylesheet Array
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   
      <ThemeProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ThemeProvider>
  
  </React.StrictMode>
);