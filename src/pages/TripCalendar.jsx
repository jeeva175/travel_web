import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import './TripCalendar.css'

function TripCalendar() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const { trips, activities, cities } = useApp()
  const [trip, setTrip] = useState(null)
  const [calendarDays, setCalendarDays] = useState([])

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

  useEffect(() => {
    if (!trip || !trip.stops) return

    const days = []
    const startDate = new Date(trip.startDate)
    const endDate = new Date(trip.endDate)
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0]
      const stop = trip.stops.find(s => {
        if (!s.startDate || !s.endDate) return false
        const stopStart = new Date(s.startDate)
        const stopEnd = new Date(s.endDate)
        return d >= stopStart && d <= stopEnd
      })
      
      days.push({
        date: new Date(d),
        dateStr,
        stop,
        activities: stop ? (stop.activities?.map(aid => activities.find(a => a.id === aid)).filter(Boolean) || []) : []
      })
    }

    setCalendarDays(days)
  }, [trip, activities])

  if (!trip) return null

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  return (
    <>
      <Navbar />
      <div className="calendar-container">
        <div className="calendar-content">
          <div className="page-header">
            <div>
              <h1>Calendar View: {trip.name}</h1>
              <p>Day-by-day view of your itinerary</p>
            </div>
            <Link to={`/trips/${tripId}`} className="back-button">
              ← Back to Trip
            </Link>
          </div>

          <div className="calendar-timeline">
            {calendarDays.map((day, index) => {
              const city = day.stop ? cities.find(c => c.id === day.stop.cityId) : null
              return (
                <div key={day.dateStr} className="calendar-day">
                  <div className="day-header">
                    <div className="day-number">Day {index + 1}</div>
                    <div className="day-date">{formatDate(day.date)}</div>
                  </div>
                  {day.stop ? (
                    <div className="day-content">
                      <div className="day-location">
                        <h3>{city ? `${city.name}, ${city.country}` : day.stop.cityName}</h3>
                      </div>
                      {day.activities.length > 0 ? (
                        <div className="day-activities">
                          {day.activities.map(activity => (
                            <div key={activity.id} className="activity-block">
                              <div className="activity-time">{activity.duration}h</div>
                              <div className="activity-details">
                                <h4>{activity.name}</h4>
                                <span className="activity-type">{activity.type}</span>
                                <span className="activity-cost">${activity.cost}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="no-activities">No activities scheduled for this day.</p>
                      )}
                    </div>
                  ) : (
                    <div className="day-content empty-day">
                      <p>Travel day or free day</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {calendarDays.length === 0 && (
            <div className="empty-state">
              <p>No itinerary dates available. Please add stops to your trip.</p>
              <Link to={`/trips/${tripId}/itinerary`} className="primary-button">
                Build Itinerary
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default TripCalendar

