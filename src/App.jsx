import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import MyTrips from './pages/MyTrips'
import CreateTrip from './pages/CreateTrip'
import TripView from './pages/TripView'
import ItineraryBuilder from './pages/ItineraryBuilder'
import CitySearch from './pages/CitySearch'
import ActivitySearch from './pages/ActivitySearch'
import TripBudget from './pages/TripBudget'
import TripCalendar from './pages/TripCalendar'
import Profile from './pages/Profile'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/trips" element={<MyTrips />} />
        <Route path="/trips/create" element={<CreateTrip />} />
        <Route path="/trips/:tripId" element={<TripView />} />
        <Route path="/trips/:tripId/itinerary" element={<ItineraryBuilder />} />
        <Route path="/trips/:tripId/budget" element={<TripBudget />} />
        <Route path="/trips/:tripId/calendar" element={<TripCalendar />} />
        <Route path="/trips/:tripId/stops/:stopId/activities" element={<ActivitySearch />} />
        <Route path="/cities" element={<CitySearch />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  )
}

export default App
