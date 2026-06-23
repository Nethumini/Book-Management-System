// ============================================================
// FILE: frontend/src/main.jsx
// PURPOSE: The JavaScript entry point for the React app.
//          It finds the <div id="root"> in index.html and
//          renders the entire React component tree inside it.
// ============================================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css'; // Global Bootstrap styles

// ReactDOM.createRoot is the React 18 way to mount the app
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        {/* StrictMode helps detect potential problems during development */}
        <App />
    </React.StrictMode>
);
