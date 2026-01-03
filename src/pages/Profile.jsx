import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import './Profile.css'

function Profile() {
  const navigate = useNavigate()
  const { currentUser, trips } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  })

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    if (currentUser) {
      setFormData({
        name: currentUser.name || '',
        email: currentUser.email || ''
      })
    }
  }, [currentUser, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all your data? This action cannot be undone.')) {
      localStorage.removeItem('trips')
      localStorage.removeItem('cities')
      localStorage.removeItem('activities')
      localStorage.removeItem('currentUser')
      localStorage.removeItem('isAuthenticated')
      window.location.reload()
    }
  }

  const handleChangePassword = () => {
    alert('Password change feature coming soon!')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would be an API call
    // For now, update local storage
    const updatedUser = { ...currentUser, ...formData }
    localStorage.setItem('currentUser', JSON.stringify(updatedUser))
    // Force reload to update context (could be improved with a setUser method in context)
    window.location.reload()
  }

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      localStorage.clear()
      window.location.href = '/login'
    }
  }

  return (
    <>
      <Navbar />
      <div className="profile-container">
        <div className="profile-content">
          <div className="page-header">
            <h1>Profile Settings</h1>
            <p>Manage your account information and preferences</p>
          </div>

          <div className="profile-stats">
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-info">
                <h3>{trips.length}</h3>
                <p>Total Trips</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🗺️</div>
              <div className="stat-info">
                <h3>
                  {trips.reduce((sum, trip) => sum + (trip.stops?.length || 0), 0)}
                </h3>
                <p>Total Stops</p>
              </div>
            </div>
          </div>

          <div className="profile-form-section">
            <h2>Account Information</h2>
            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="primary-button">
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          <div className="profile-section">
            <h2>Account Actions</h2>
            <div className="action-buttons">
              <button onClick={handleChangePassword} className="secondary-button">
                Change Password
              </button>
              <button onClick={handleResetData} className="warning-button">
                Reset All Data
              </button>
              <button onClick={handleDeleteAccount} className="danger-button">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Profile

