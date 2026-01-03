import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import './ActivitySearch.css'

function ActivitySearch() {
  const { tripId, stopId } = useParams()
  const navigate = useNavigate()
  const { trips, updateTrip, activities, setActivities, cities } = useApp()
  const [trip, setTrip] = useState(null)
  const [stop, setStop] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [filteredActivities, setFilteredActivities] = useState([])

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

    const foundStop = foundTrip.stops?.find(s => s.id === stopId)
    if (!foundStop) {
      navigate(`/trips/${tripId}/itinerary`)
      return
    }
    setStop(foundStop)
  }, [tripId, stopId, trips, navigate])

  // Activities are initialized in AppContext

  useEffect(() => {
    let filtered = activities.filter(a => a.cityId === stop?.cityId)

    if (searchTerm) {
      filtered = filtered.filter(activity =>
        activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedType) {
      filtered = filtered.filter(activity => activity.type === selectedType)
    }

    setFilteredActivities(filtered)
  }, [activities, searchTerm, selectedType, stop])

  const activityTypes = [...new Set(activities.map(a => a.type))].sort()
  const stopActivities = stop?.activities?.map(aid => activities.find(a => a.id === aid)).filter(Boolean) || []

  const handleToggleActivity = (activityId) => {
    const currentActivities = stop.activities || []
    const isSelected = currentActivities.includes(activityId)
    
    const updatedActivities = isSelected
      ? currentActivities.filter(id => id !== activityId)
      : [...currentActivities, activityId]

    const updatedStops = trip.stops.map(s =>
      s.id === stopId ? { ...s, activities: updatedActivities } : s
    )

    updateTrip(tripId, { stops: updatedStops })
    setStop({ ...stop, activities: updatedActivities })
  }

  if (!trip || !stop) return null

  const city = cities.find(c => c.id === stop.cityId)

  return (
    <>
      <Navbar />
      <div className="activity-search-container">
        <div className="activity-search-content">
          <div className="page-header">
            <div>
              <h1>Activities in {city ? `${city.name}, ${city.country}` : stop.cityName}</h1>
              <p>Add activities to your itinerary</p>
            </div>
            <Link to={`/trips/${tripId}/itinerary`} className="back-button">
              ← Back to Itinerary
            </Link>
          </div>

          <div className="selected-activities">
            <h3>Selected Activities ({stopActivities.length})</h3>
            {stopActivities.length > 0 ? (
              <div className="selected-list">
                {stopActivities.map(activity => (
                  <div key={activity.id} className="selected-item">
                    <div>
                      <h4>{activity.name}</h4>
                      <span className="activity-type">{activity.type}</span>
                    </div>
                    <div className="activity-cost">${activity.cost}</div>
                    <button
                      onClick={() => handleToggleActivity(activity.id)}
                      className="remove-activity"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-selected">No activities selected yet.</p>
            )}
          </div>

          <div className="search-filters">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-group">
              <label>Filter by Type:</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="">All Types</option>
                {activityTypes.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="activities-grid">
            {filteredActivities.map(activity => {
              const isSelected = stop.activities?.includes(activity.id)
              return (
                <div key={activity.id} className={`activity-card ${isSelected ? 'selected' : ''}`}>
                  <div className="activity-header">
                    <h3>{activity.name}</h3>
                    <span className="activity-type-badge">{activity.type}</span>
                  </div>
                  <p className="activity-description">{activity.description}</p>
                  <div className="activity-footer">
                    <div className="activity-info">
                      <span>{activity.duration} hours</span>
                      <span className="activity-price">${activity.cost}</span>
                    </div>
                    <button
                      onClick={() => handleToggleActivity(activity.id)}
                      className={isSelected ? 'remove-button' : 'add-button'}
                    >
                      {isSelected ? 'Remove' : 'Add'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {filteredActivities.length === 0 && (
            <div className="empty-state">
              <p>No activities found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default ActivitySearch

