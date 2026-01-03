import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import './MyTrips.css'

function MyTrips() {
  const navigate = useNavigate()
  const { trips, deleteTrip } = useApp()

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [navigate])

  const handleDelete = (e, tripId) => {
    e.preventDefault()
    e.stopPropagation()
    if (window.confirm('Are you sure you want to delete this trip?')) {
      deleteTrip(tripId)
    }
  }

  const sortedTrips = [...trips].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  return (
    <>
      <Navbar />
      <div className="my-trips-container">
        <div className="my-trips-content">
          <div className="page-header">
            <h1>My Trips</h1>
            <Link to="/trips/create" className="create-button">
              + Create New Trip
            </Link>
          </div>

          {trips.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✈️</div>
              <h2>No trips yet</h2>
              <p>Start planning your first adventure by creating a new trip!</p>
              <Link to="/trips/create" className="primary-button">
                Create Your First Trip
              </Link>
            </div>
          ) : (
            <div className="trips-grid">
              {sortedTrips.map(trip => (
                <Link key={trip.id} to={`/trips/${trip.id}`} className="trip-card">
                  <div className="trip-card-header">
                    <h3>{trip.name}</h3>
                    <div className="trip-actions" onClick={(e) => e.preventDefault()}>
                      <Link
                        to={`/trips/${trip.id}/edit`}
                        className="action-button edit"
                        onClick={(e) => e.stopPropagation()}
                      >
                        ✏️
                      </Link>
                      <button
                        className="action-button delete"
                        onClick={(e) => handleDelete(e, trip.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                  <div className="trip-dates">
                    {new Date(trip.startDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })} - {new Date(trip.endDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </div>
                  {trip.description && (
                    <p className="trip-description">{trip.description}</p>
                  )}
                  <div className="trip-footer">
                    <span className="trip-info">
                      <span className="info-item">{trip.stops?.length || 0} Stops</span>
                      {trip.budget > 0 && (
                        <span className="info-item">${trip.budget.toLocaleString()} Budget</span>
                      )}
                    </span>
                    <span className="view-link">View Details →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default MyTrips

