import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import './CitySearch.css'

function CitySearch() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const tripId = searchParams.get('tripId')
  const { cities, setCities, trips, updateTrip } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('')
  const [filteredCities, setFilteredCities] = useState([])

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    // Cities are initialized in AppContext
  }, [cities.length, setCities, navigate])

  useEffect(() => {
    let filtered = cities

    if (searchTerm) {
      filtered = filtered.filter(city =>
        city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        city.country.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCountry) {
      filtered = filtered.filter(city => city.country === selectedCountry)
    }

    setFilteredCities(filtered)
  }, [cities, searchTerm, selectedCountry])

  const countries = [...new Set(cities.map(city => city.country))].sort()

  const handleAddToTrip = (city) => {
    if (!tripId) {
      navigate('/trips')
      return
    }

    const trip = trips.find(t => t.id === tripId)
    if (!trip) return

    const stops = trip.stops || []
    const newStop = {
      id: Date.now().toString(),
      cityId: city.id,
      cityName: city.name,
      startDate: '',
      endDate: '',
      activities: []
    }

    updateTrip(tripId, { stops: [...stops, newStop] })
    navigate(`/trips/${tripId}/itinerary`)
  }

  return (
    <>
      <Navbar />
      <div className="city-search-container">
        <div className="city-search-content">
          <div className="page-header">
            <h1>Search Cities</h1>
            <p>Discover amazing destinations for your next trip</p>
          </div>

          <div className="search-filters">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search cities by name or country..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-group">
              <label>Filter by Country:</label>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
              >
                <option value="">All Countries</option>
                {countries.map(country => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="cities-grid">
            {filteredCities.map(city => (
              <div key={city.id} className="city-card">
                <div className="city-header">
                  <div className="city-icon">{city.image}</div>
                  <div>
                    <h3>{city.name}</h3>
                    <p className="city-country">{city.country}</p>
                  </div>
                </div>
                <p className="city-description">{city.description}</p>
                <div className="city-stats">
                  <div className="stat">
                    <span className="stat-label">Cost Index:</span>
                    <span className="stat-value">{city.costIndex}/100</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Popularity:</span>
                    <span className="stat-value">{city.popularity}%</span>
                  </div>
                </div>
                {tripId ? (
                  <button
                    onClick={() => handleAddToTrip(city)}
                    className="add-button"
                  >
                    Add to Trip
                  </button>
                ) : (
                  <Link to="/trips/create" className="add-button">
                    Create Trip
                  </Link>
                )}
              </div>
            ))}
          </div>

          {filteredCities.length === 0 && (
            <div className="empty-state">
              <p>No cities found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default CitySearch

