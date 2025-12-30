// Import React (needed for JSX)
import React from 'react';

import './index.css';

// Import ReactDOM to attach React to the browser DOM
import ReactDOM from 'react-dom/client';

// Import the root React component
import App from './App';

// Find the HTML element with id="root"
// and tell React to render the App component inside it
ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
).render(
    // StrictMode helps catch bugs during development
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

//SUMMARY: This file connects React to HTML