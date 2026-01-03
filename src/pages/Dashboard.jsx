import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const { currentUser, trips } = useApp()

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [navigate])

  const upcomingTrips = trips
    .filter(trip => new Date(trip.endDate) >= new Date())
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    .slice(0, 3)

  const totalBudget = trips.reduce((sum, trip) => sum + (trip.budget || 0), 0)

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-content">
          <div className="welcome-section">
            <h1>Welcome back, {currentUser?.name || 'Traveler'}! 🌍</h1>
            <p>Start planning your next adventure or explore new destinations.</p>
            <Link to="/trips/create" className="primary-button">
              ✈️ Plan New Trip
            </Link>
          </div>

          <div className="dashboard-stats">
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
                <h3>{upcomingTrips.length}</h3>
                <p>Upcoming Trips</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>${totalBudget.toLocaleString()}</h3>
                <p>Total Budget</p>
              </div>
            </div>
          </div>

          {upcomingTrips.length > 0 ? (
            <div className="section">
              <div className="section-header">
                <h2>Upcoming Trips</h2>
                <Link to="/trips" className="view-all-link">View All →</Link>
              </div>
              <div className="trip-cards">
                {upcomingTrips.map(trip => (
                  <Link key={trip.id} to={`/trips/${trip.id}`} className="trip-card">
                    <div className="trip-card-header">
                      <h3>{trip.name}</h3>
                      <span className="trip-dates">
                        {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                      </span>
                    </div>
                    {trip.description && <p className="trip-description">{trip.description}</p>}
                    <div className="trip-card-footer">
                      <span className="trip-stops">{trip.stops?.length || 0} Stops</span>
                      {trip.budget && <span className="trip-budget">${trip.budget.toLocaleString()}</span>}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">✈️</div>
              <h2>No trips yet</h2>
              <p>Start planning your first adventure by creating a new trip!</p>
              <Link to="/trips/create" className="primary-button">
                Create Your First Trip
              </Link>
            </div>
          )}

          <div className="section">
            <div className="section-header">
              <h2>Popular Destinations</h2>
            </div>
            <div className="popular-cities">
              <Link to="/cities" className="city-card">
                <div className="city-icon">🗼</div>
                <h3>Paris</h3>
                <p>France</p>
              </Link>
              <Link to="/cities" className="city-card">
                <div className="city-icon">🏯</div>
                <h3>Tokyo</h3>
                <p>Japan</p>
              </Link>
              <Link to="/cities" className="city-card">
                <div className="city-icon">🗽</div>
                <h3>New York</h3>
                <p>USA</p>
              </Link>
              <Link to="/cities" className="city-card">
                <div className="city-icon">🎩</div>
                <h3>London</h3>
                <p>UK</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard
