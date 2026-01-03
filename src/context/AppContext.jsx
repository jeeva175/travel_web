import { createContext, useContext, useState, useEffect } from 'react'
import { sampleCities, sampleActivities } from '../data/sampleData'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  // Initialize state from localStorage using lazy initialization
  // This prevents race conditions where effects might save empty state before loading
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('currentUser')
      return saved ? JSON.parse(saved) : null
    } catch (e) {
      console.error('Error loading user:', e)
      return null
    }
  })

  const [trips, setTrips] = useState(() => {
    try {
      const saved = localStorage.getItem('trips')
      return saved ? JSON.parse(saved) : []
    } catch (e) {
      console.error('Error loading trips:', e)
      return []
    }
  })

  const [cities, setCities] = useState(() => {
    try {
      const saved = localStorage.getItem('cities')
      if (saved) return JSON.parse(saved)
      
      // Initialize with sample data if nothing saved
      localStorage.setItem('cities', JSON.stringify(sampleCities))
      return sampleCities
    } catch (e) {
      console.error('Error loading cities:', e)
      return sampleCities
    }
  })

  const [activities, setActivities] = useState(() => {
    try {
      const saved = localStorage.getItem('activities')
      if (saved) return JSON.parse(saved)
      
      // Initialize with sample data if nothing saved
      localStorage.setItem('activities', JSON.stringify(sampleActivities))
      return sampleActivities
    } catch (e) {
      console.error('Error loading activities:', e)
      return sampleActivities
    }
  })

  // Persistence Effects - Save to localStorage on changes
  
  // Save trips
  useEffect(() => {
    try {
      localStorage.setItem('trips', JSON.stringify(trips))
    } catch (error) {
      console.error('Error saving trips:', error)
    }
  }, [trips])

  // Save user
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser))
      } else {
        localStorage.removeItem('currentUser')
      }
    } catch (error) {
      console.error('Error saving user:', error)
    }
  }, [currentUser])

  // Save cities
  useEffect(() => {
    try {
      localStorage.setItem('cities', JSON.stringify(cities))
    } catch (error) {
      console.error('Error saving cities:', error)
    }
  }, [cities])

  // Save activities
  useEffect(() => {
    try {
      localStorage.setItem('activities', JSON.stringify(activities))
    } catch (error) {
      console.error('Error saving activities:', error)
    }
  }, [activities])

  const addTrip = (trip) => {
    const newTrip = {
      ...trip,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    setTrips(prevTrips => [...prevTrips, newTrip])
    return newTrip.id
  }

  const updateTrip = (id, updates) => {
    setTrips(prevTrips => prevTrips.map(trip => trip.id === id ? { ...trip, ...updates } : trip))
  }

  const deleteTrip = (id) => {
    setTrips(prevTrips => prevTrips.filter(trip => trip.id !== id))
  }

  const login = (userData) => {
    setCurrentUser(userData)
    localStorage.setItem('currentUser', JSON.stringify(userData))
    localStorage.setItem('isAuthenticated', 'true')
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('currentUser')
    localStorage.removeItem('isAuthenticated')
  }

  const value = {
    currentUser,
    trips,
    cities,
    activities,
    setCities,
    setActivities,
    addTrip,
    updateTrip,
    deleteTrip,
    login,
    logout
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

