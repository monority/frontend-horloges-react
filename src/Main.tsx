import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Root from './Root'
import './index.css'
import { LenisProvider } from './utils/lenis'


const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <LenisProvider>
          <Root />
        </LenisProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
)