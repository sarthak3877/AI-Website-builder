import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom"
import {appcontextProvider} from './context/appcontext'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <appcontextProvider>
    <App />
    </appcontextProvider>
   
  </BrowserRouter>,
)
