import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import '@fontsource-variable/alexandria';
import '@fontsource-variable/space-grotesk';
import './index.css';

// TODO: Import global styles
// import './styles/variables.css';
// import './styles/typography.css';
// import './styles/animations.css';
// import './styles/utilities.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

