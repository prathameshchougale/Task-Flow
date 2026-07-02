import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const Navbar = () => {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

  return (
    <nav className="navbar">
      <h2 className="logo">TaskFlow</h2>
      <div className="nav-links">
        <Link to='/' className={location.pathname === '/' ? 'active' : ''}>Home</Link>
        <Link to='/add' className={location.pathname === '/add' ? 'active' : ''}>Add Task</Link>
        <Link to='/setting' className={location.pathname === '/setting' ? 'active' : ''}>Preferences</Link>
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  )
}

export default Navbar