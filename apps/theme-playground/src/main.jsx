import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

// Mesmo entry point que os apps consumidores usam: legado + core + semantic + components + tema escuro.
import '../../../packages/tokens/build/css/giro-tokens.css';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
