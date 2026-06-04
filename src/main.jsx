/*
 * ============================================================
 *  HOW TO RUN THIS PORTFOLIO IN VS CODE TERMINAL
 * ============================================================
 *
 *  1. Open VS Code Terminal:
 *     Shortcut → Ctrl + ` (backtick)
 *
 *  2. Navigate to the Portfolio folder (if not already there):
 *     cd d:\Amirtha\Portfolio
 *
 *  3. Install dependencies (only needed once):
 *     npm install
 *
 *  4. Start the development server:
 *     npm run dev
 *
 *  5. Open in browser:
 *     → http://localhost:5173
 *
 *  The page hot-reloads automatically on every file save.
 *
 *  To stop the server: Press Ctrl + C in the terminal
 * ============================================================
 */


import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
