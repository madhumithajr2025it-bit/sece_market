import { StrictMode } from 'react'     //step 1 - download the router
import { createRoot } from 'react-dom/client'    
import {BrowserRouter} from 'react-router-dom'   //step 2 - import the router
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
                                  
  <StrictMode>
    <App />
  </StrictMode>,

  </BrowserRouter>
)
