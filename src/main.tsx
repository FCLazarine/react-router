import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import "./main.css"
import { BrowserRouter } from 'react-router';


import {AppRoutes} from './routes/appRoutes'; // Ensure the correct path to the App component

// Ensure the correct path to the App component

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
    
  </StrictMode>
)
