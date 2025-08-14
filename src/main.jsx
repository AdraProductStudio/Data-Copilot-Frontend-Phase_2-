import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.js';
import { DataProvider } from './hooks/GlobalContext.jsx';


createRoot(document.getElementById('root')).render(
  <DataProvider>
    <App />
  </DataProvider>,
)
