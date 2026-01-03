import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import './TripView.css'

function TripView() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const { trips, cities, activities } = useApp()
  const [trip, setTrip] = useState(null)
  const [viewMode, setViewMode] = useState('list') // 'list' or 'calendar'

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    const foundTrip = trips.find(t => t.id === tripId)
    if (!foundTrip) {
      navigate('/trips')
      return
    }
    setTrip(foundTrip)
  }, [tripId, trips, navigate])

  // Cities and activities are initialized in AppContext

  if (!trip) return null

  const calculateTotalCost = () => {
    let total = 0
    trip.stops?.forEach(stop => {
      stop.activities?.forEach(activityId => {
        const activity = activities.find(a => a.id === activityId)
        if (activity) total += activity.cost
      })
    })
    return total
  }

  const totalCost = calculateTotalCost()

  return (
    <>
      <Navbar />
      <div className="trip-view-container">
        <div className="trip-view-content">
          <div className="trip-header">
            <div>
              <h1>{trip.name}</h1>
              <div className="trip-meta">
                <span>{new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}</span>
                {trip.budget > 0 && <span>Budget: ${trip.budget.toLocaleString()}</span>}
              </div>
            </div>
            <div className="trip-actions">
              <Link to={`/trips/${tripId}/itinerary`} className="action-button">
                Edit Itinerary
              </Link>
              <Link to={`/trips/${tripId}/budget`} className="action-button">
                View Budget
              </Link>
              <Link to={`/trips/${tripId}/calendar`} className="action-button">
                Calendar View
              </Link>
            </div>
          </div>

          {trip.description && (
            <div className="trip-description-box">
              <p>{trip.description}</p>
            </div>
          )}

          <div className="view-toggle">
            <button
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
            >
              List View
            </button>
            <button
              className={viewMode === 'calendar' ? 'active' : ''}
              onClick={() => setViewMode('calendar')}
            >
              Timeline View
            </button>
          </div>

          {viewMode === 'list' ? (
            <div className="stops-list">
              {trip.stops && trip.stops.length > 0 ? (
                trip.stops.map((stop, index) => {
                  const city = cities.find(c => c.id === stop.cityId)
                  const stopActivities = stop.activities?.map(aid => activities.find(a => a.id === aid)).filter(Boolean) || []
                  return (
                    <div key={stop.id} className="stop-section">
                      <div className="stop-header">
                        <div>
                          <h2>
                            <span className="stop-number">{index + 1}</span>
                            {city ? `${city.name}, ${city.country}` : stop.cityName || 'Unknown City'}
                          </h2>
                          <p className="stop-dates">
                            {stop.startDate && new Date(stop.startDate).toLocaleDateString()} - {stop.endDate && new Date(stop.endDate).toLocaleDateString()}
                          </p>
                        </div>
                        <Link to={`/trips/${tripId}/stops/${stop.id}/activities`} className="manage-activities">
                          Manage Activities
                        </Link>
                      </div>
                      {stopActivities.length > 0 ? (
                        <div className="activities-list">
                          {stopActivities.map(activity => (
                            <div key={activity.id} className="activity-item">
                              <div className="activity-info">
                                <h4>{activity.name}</h4>
                                <span className="activity-type">{activity.type}</span>
                              </div>
                              <div className="activity-details">
                                <span>{activity.duration} hrs</span>
                                <span>${activity.cost}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="no-activities">No activities added yet.</p>
                      )}
                    </div>
                  )
                })
              ) : (
                <div className="empty-state">
                  <p>No stops in this trip yet. Start building your itinerary!</p>
                  <Link to={`/trips/${tripId}/itinerary`} className="primary-button">
                    Build Itinerary
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="timeline-view">
              {trip.stops && trip.stops.map((stop, index) => {
                const city = cities.find(c => c.id === stop.cityId)
                return (
                  <div key={stop.id} className="timeline-item">
                    <div className="timeline-marker">{index + 1}</div>
                    <div className="timeline-content">
                      <h3>{city ? `${city.name}, ${city.country}` : stop.cityName}</h3>
                      <p>{stop.startDate && new Date(stop.startDate).toLocaleDateString()} - {stop.endDate && new Date(stop.endDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {trip.stops && trip.stops.length > 0 && (
            <div className="trip-summary">
              <h3>Trip Summary</h3>
              <div className="summary-stats">
                <div className="summary-item">
                  <span className="label">Total Stops:</span>
                  <span className="value">{trip.stops.length}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Total Activities:</span>
                  <span className="value">
                    {trip.stops.reduce((sum, stop) => sum + (stop.activities?.length || 0), 0)}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="label">Estimated Cost:</span>
                  <span className="value">${totalCost.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default TripView

