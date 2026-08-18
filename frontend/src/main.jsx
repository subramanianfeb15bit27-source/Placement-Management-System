import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Import all global and module-specific stylesheets
import './index.css';
import './styles/student.css';
import './styles/admin.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);