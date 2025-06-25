import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { UserProvider } from './context/UserContext'; // 👈 IMPORTANTE

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider> {/* 👈 ENVUELVE TODA LA APP */}
        <App />
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>
);
