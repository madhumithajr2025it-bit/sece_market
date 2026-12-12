import { useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import About from './assets/About'
import Header from './assets/Header'
import Home from './assets/Home'
import Login from './assets/Login'
import Product from './assets/product'
import Signup from './assets/Signup'
import Support from './assets/Support'
import { readUserFromToken } from './assets/auth'

const TOKEN_KEY = 'sece-market-token'

function getSavedToken() {
  const token = localStorage.getItem(TOKEN_KEY)
  if (!token || !readUserFromToken(token)) {
    localStorage.removeItem(TOKEN_KEY)
    return ''
  }
  return token
}

function App() {
  const [token, setToken] = useState(getSavedToken)
  const user = token ? readUserFromToken(token) : null
  const navigate = useNavigate()

  function handleLogin(newToken) {
    localStorage.setItem(TOKEN_KEY, newToken)
    setToken(newToken)
    navigate('/products')
  }

  function handleLogout() {
    localStorage.removeItem(TOKEN_KEY)
    setToken('')
    navigate('/')
  }

  return (
    <div className="app-shell">
      <Header user={user} onLogout={handleLogout} />
      <main>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/products" element={<Product token={token} user={user} />} />
          <Route path="/product" element={<Navigate to="/products" replace />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/support" element={<Support />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span>SECE Market</span>
        <span>Simple shopping, built for buyers and sellers.</span>
      </footer>
    </div>
  )
}

export default App
