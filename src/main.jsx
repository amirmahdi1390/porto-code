import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import  ProgrammerSite  from './ProgrammerSite.jsx'
import ProgrammerForm from './programmerForm.jsx'
import { HelmetProvider } from 'react-helmet-async'; // اضافه شد
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <HelmetProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/ProgrammerSite/:programmerId" element={<ProgrammerSite/>} />
        <Route path="/ProgrammerForm" element={<ProgrammerForm/>} />
      </Routes>
    </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)

