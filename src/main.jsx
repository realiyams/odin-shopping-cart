import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom"
import App from './App.jsx'
import "./styles/app.css"
import "./styles/shop.css"
import "./styles/cart.css"
import "./styles/home.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/odin-shopping-cart">
      <App />
    </BrowserRouter>
  </StrictMode>,
)
