import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser, logout } = useApp()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  if (location.pathname === '/login' || location.pathname === '/signup') {
    return null
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          🌍 GlobeTrotter
        </Link>
        <button className="hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className={`navbar-menu ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
            Dashboard
          </Link>
          <Link to="/trips" className={location.pathname.startsWith('/trips') ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
            My Trips
          </Link>
          <Link to="/cities" className={location.pathname === '/cities' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
            Cities
          </Link>
          <Link to="/profile" className={location.pathname === '/profile' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>
            Profile
          </Link>
        </div>
        <div className="navbar-user">
          <span className="user-name">{currentUser?.name || 'User'}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

