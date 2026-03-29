import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppContextprovider from './Context/context.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppContextprovider>
      <App />
    </AppContextprovider>
    
  </StrictMode>,
)
