import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Framed in a store page, the page sizes the frame to the screen and the card follows it (App.css).
if (window.parent !== window) document.documentElement.classList.add('obg-framed');
import './App.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
