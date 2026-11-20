import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { installDemoApi } from './demoApi.js'

// GitHub Pages demo: built with VITE_DEMO=true. The network is replaced by an in-browser
// fake back-end with made-up data (see demoApi.js). HashRouter keeps links working on a static host.
const DEMO = import.meta.env.VITE_DEMO === 'true'
if (DEMO) installDemoApi(import.meta.env.VITE_API_URL)
const Router = DEMO ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)
