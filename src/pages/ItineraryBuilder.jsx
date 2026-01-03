import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import './ItineraryBuilder.css'

function ItineraryBuilder() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const { trips, updateTrip, cities, setCities } = useApp()
  const [trip, setTrip] = useState(null)
  const [stops, setStops] = useState([])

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
    setStops(foundTrip.stops || [])
  }, [tripId, trips, navigate])

  // Cities are initialized in AppContext

  const handleAddStop = () => {
    const newStop = {
      id: Date.now().toString(),
      cityId: '',
      cityName: '',
      startDate: '',
      endDate: '',
      activities: []
    }
    setStops([...stops, newStop])
  }

  const handleStopChange = (stopId, field, value) => {
    setStops(stops.map(stop => {
      if (stop.id === stopId) {
        const updated = { ...stop, [field]: value }
        if (field === 'cityId') {
          const city = cities.find(c => c.id === value)
          if (city) {
            updated.cityName = city.name
          }
        }
        return updated
      }
      return stop
    }))
  }

  const handleRemoveStop = (stopId) => {
    setStops(stops.filter(s => s.id !== stopId))
  }

  const handleSave = () => {
    updateTrip(tripId, { stops })
    navigate(`/trips/${tripId}`)
  }

  const handleAddActivity = (stopId) => {
    navigate(`/trips/${tripId}/stops/${stopId}/activities`)
  }

  if (!trip) return null

  return (
    <>
      <Navbar />
      <div className="itinerary-builder-container">
        <div className="itinerary-builder-content">
          <div className="page-header">
            <div>
              <h1>Build Itinerary: {trip.name}</h1>
              <p>Add cities and dates for each stop on your trip</p>
            </div>
            <Link to={`/cities?tripId=${tripId}`} className="primary-button">
              + Search Cities
            </Link>
          </div>

          <div className="stops-list">
            {stops.map((stop, index) => (
              <div key={stop.id} className="stop-card">
                <div className="stop-header">
                  <h3>Stop {index + 1}</h3>
                  {stops.length > 1 && (
                    <button
                      onClick={() => handleRemoveStop(stop.id)}
                      className="remove-button"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="stop-form">
                  <div className="form-group">
                    <label>City</label>
                    <select
                      value={stop.cityId}
                      onChange={(e) => handleStopChange(stop.id, 'cityId', e.target.value)}
                    >
                      <option value="">Select a city</option>
                      {cities.map(city => (
                        <option key={city.id} value={city.id}>
                          {city.name}, {city.country}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Start Date</label>
                      <input
                        type="date"
                        value={stop.startDate}
                        onChange={(e) => handleStopChange(stop.id, 'startDate', e.target.value)}
                        min={trip.startDate}
                        max={trip.endDate}
                      />
                    </div>
                    <div className="form-group">
                      <label>End Date</label>
                      <input
                        type="date"
                        value={stop.endDate}
                        onChange={(e) => handleStopChange(stop.id, 'endDate', e.target.value)}
                        min={stop.startDate || trip.startDate}
                        max={trip.endDate}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddActivity(stop.id)}
                    className="add-activities-button"
                    disabled={!stop.cityId}
                  >
                    {stop.activities?.length > 0 
                      ? `Manage Activities (${stop.activities.length})`
                      : 'Add Activities'
                    }
                  </button>
                </div>
              </div>
            ))}

            {stops.length === 0 && (
              <div className="empty-stops">
                <p>No stops added yet. Click "Add Stop" to begin building your itinerary.</p>
              </div>
            )}
          </div>

          <div className="builder-actions">
            <button onClick={handleAddStop} className="add-stop-button">
              + Add Stop
            </button>
          </div>

          <div className="form-actions">
            <Link to={`/trips/${tripId}`} className="secondary-button">
              Cancel
            </Link>
            <button onClick={handleSave} className="primary-button">
              Save Itinerary
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default ItineraryBuilder

