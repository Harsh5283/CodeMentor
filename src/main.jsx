import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import DarkModeProvider from './context/DarkModeContext'
import { AuthProvider } from './context/Authcontext.jsx';
import { setAuthToken } from './services/api';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DarkModeProvider>
      <AuthProvider>
        {/* hydrate auth token for API calls */}
        {(() => { const t = localStorage.getItem('cm_auth_token'); if (t) setAuthToken(t); return null; })()}
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AuthProvider>
    </DarkModeProvider>
  </StrictMode>,
)
