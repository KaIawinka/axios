import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const navigate = useNavigate()

  useEffect(() => {
    const handleStorage = () => setToken(localStorage.getItem('token'))
    const handleAuthChanged = () => setToken(localStorage.getItem('token'))
    window.addEventListener('storage', handleStorage)
    window.addEventListener('authChanged', handleAuthChanged)
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('authChanged', handleAuthChanged)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    window.dispatchEvent(new Event('authChanged'))
    setToken(null)
    navigate('/login')
  }

  return (
    <header>
      <nav>
        Header
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/servise">Servise</Link>
        <Link to="/jiko">Jiko</Link>
        <Link to="/kin">Cocktails</Link>
        {!token && <Link to="/register">Register</Link>}
        {!token && <Link to="/login">Login</Link>}
        {token && <button type="button" onClick={handleLogout}>Logout</button>}
      </nav>
    </header>
  )
}

export default Header