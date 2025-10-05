import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AddminContext from './appContext/AddminContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AddminContext>
        <App />
    </AddminContext>
  </BrowserRouter>,
)
