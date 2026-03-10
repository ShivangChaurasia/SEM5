import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

class Greeting extends React.Component {
  render() {
    return <h1>Hello, welcome to INT252 React Vite Project!</h1>
  }
}

// Entry point: render App. Greeting is defined here for quick testing but not exported.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
