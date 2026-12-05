import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './tokens.css'
import './direction.css'
import './maison-editorial.css'
import './imk-refonte.css'
import './v3-prisme.css'
import './v3-blank-sheet.css'
import './passeport/passeport.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
