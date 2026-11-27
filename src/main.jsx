import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ProgressoProvider } from './lib/progresso'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ProgressoProvider>
        <App />
      </ProgressoProvider>
    </BrowserRouter>
  </StrictMode>,
)
