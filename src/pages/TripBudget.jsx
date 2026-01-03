import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import './TripBudget.css'

function TripBudget() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const { trips, activities, cities, updateTrip } = useApp()
  const [trip, setTrip] = useState(null)
  const [budgetData, setBudgetData] = useState({
    activities: 0,
    accommodation: 0,
    transport: 0,
    meals: 0
  })
  const [isEditingBudget, setIsEditingBudget] = useState(false)
  const [newBudget, setNewBudget] = useState('')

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
    if (!trip) return

    const breakdown = {
      activities: 0,
      accommodation: 0,
      transport: 0,
      meals: 0
    }

    trip.stops?.forEach(stop => {
      stop.activities?.forEach(activityId => {
        const activity = activities.find(a => a.id === activityId)
        if (activity) {
          breakdown.activities += activity.cost
        }
      })
      // Estimate accommodation (assuming $100 per night per stop)
      if (stop.startDate && stop.endDate) {
        const days = Math.ceil((new Date(stop.endDate) - new Date(stop.startDate)) / (1000 * 60 * 60 * 24))
        breakdown.accommodation += days * 100
      }
      // Estimate transport between cities ($200 per stop)
      breakdown.transport += 200
      // Estimate meals ($50 per day)
      if (stop.startDate && stop.endDate) {
        const days = Math.ceil((new Date(stop.endDate) - new Date(stop.startDate)) / (1000 * 60 * 60 * 24))
        breakdown.meals += days * 50
      }
    })

    setBudgetData(breakdown)
  }, [trip, activities])

  const handleSetBudget = (e) => {
    e.preventDefault()
    const budget = parseFloat(newBudget)
    if (budget > 0) {
      updateTrip(tripId, { budget })
      setTrip(prev => ({ ...prev, budget }))
      setIsEditingBudget(false)
      setNewBudget('')
    }
  }

  if (!trip) return null

  const totalCost = Object.values(budgetData).reduce((sum, val) => sum + val, 0)
  const budget = trip.budget || 0
  const remaining = budget > 0 ? budget - totalCost : 0
  const percentage = budget > 0 ? (totalCost / budget) * 100 : 0

  const categories = [
    { name: 'Activities', value: budgetData.activities, color: '#667eea' },
    { name: 'Accommodation', value: budgetData.accommodation, color: '#764ba2' },
    { name: 'Transport', value: budgetData.transport, color: '#f093fb' },
    { name: 'Meals', value: budgetData.meals, color: '#4facfe' }
  ]

  return (
    <>
      <Navbar />
      <div className="budget-container">
        <div className="budget-content">
          <div className="page-header">
            <div>
              <h1>Budget Breakdown: {trip.name}</h1>
              <p>Track your spending and stay within budget</p>
            </div>
            <Link to={`/trips/${tripId}`} className="back-button">
              ← Back to Trip
            </Link>
          </div>

          <div className="budget-summary">
            <div className="summary-card">
              <h3>Total Estimated Cost</h3>
              <div className="amount">${totalCost.toLocaleString()}</div>
            </div>
            {budget > 0 ? (
              <>
                <div className="summary-card">
                  <h3>Budget</h3>
                  <div className="amount">${budget.toLocaleString()}</div>
                  <button onClick={() => setIsEditingBudget(true)} className="edit-budget-btn">
                    Edit
                  </button>
                </div>
                <div className={`summary-card ${remaining < 0 ? 'over-budget' : ''}`}>
                  <h3>{remaining >= 0 ? 'Remaining' : 'Over Budget'}</h3>
                  <div className="amount">${Math.abs(remaining).toLocaleString()}</div>
                </div>
              </>
            ) : (
              <div className="summary-card set-budget-card">
                <h3>Set Your Budget</h3>
                <p>Define your total budget to track spending</p>
                <button onClick={() => setIsEditingBudget(true)} className="primary-button">
                  Set Budget
                </button>
              </div>
            )}
          </div>

          {isEditingBudget && (
            <div className="budget-modal">
              <div className="modal-content">
                <h3>{budget > 0 ? 'Update Budget' : 'Set Budget'}</h3>
                <form onSubmit={handleSetBudget}>
                  <div className="form-group">
                    <label htmlFor="budget">Total Budget ($)</label>
                    <input
                      type="number"
                      id="budget"
                      value={newBudget}
                      onChange={(e) => setNewBudget(e.target.value)}
                      placeholder="Enter your total budget"
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                  <div className="modal-actions">
                    <button type="button" onClick={() => { setIsEditingBudget(false); setNewBudget(''); }} className="secondary-button">
                      Cancel
                    </button>
                    <button type="submit" className="primary-button">
                      {budget > 0 ? 'Update' : 'Set'} Budget
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {budget > 0 && (
            <div className="budget-progress">
              <div className="progress-header">
                <span>Budget Usage</span>
                <span>{percentage.toFixed(1)}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className={`progress-fill ${percentage > 100 ? 'over' : ''}`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>
          )}

          <div className="breakdown-section">
            <h2>Cost Breakdown</h2>
            <div className="breakdown-list">
              {categories.map(category => (
                <div key={category.name} className="breakdown-item">
                  <div className="breakdown-header">
                    <div className="breakdown-info">
                      <div
                        className="color-indicator"
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="category-name">{category.name}</span>
                    </div>
                    <span className="category-amount">${category.value.toLocaleString()}</span>
                  </div>
                  <div className="breakdown-bar">
                    <div
                      className="breakdown-fill"
                      style={{
                        width: `${totalCost > 0 ? (category.value / totalCost) * 100 : 0}%`,
                        backgroundColor: category.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="budget-chart">
            <h2>Budget Distribution</h2>
            <div className="pie-chart-container">
              <svg viewBox="0 0 200 200" className="pie-chart">
                {(() => {
                  let currentAngle = 0
                  return categories.map(category => {
                    const percentage = totalCost > 0 ? (category.value / totalCost) * 100 : 0
                    const angle = (percentage / 100) * 360
                    const startAngle = currentAngle
                    currentAngle += angle
                    const x1 = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180)
                    const y1 = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180)
                    const x2 = 100 + 80 * Math.cos((currentAngle - 90) * Math.PI / 180)
                    const y2 = 100 + 80 * Math.sin((currentAngle - 90) * Math.PI / 180)
                    const largeArc = angle > 180 ? 1 : 0

                    return (
                      <path
                        key={category.name}
                        d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={category.color}
                        opacity="0.8"
                      />
                    )
                  })
                })()}
              </svg>
              <div className="chart-legend">
                {categories.map(category => (
                  <div key={category.name} className="legend-item">
                    <div
                      className="legend-color"
                      style={{ backgroundColor: category.color }}
                    />
                    <span>{category.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TripBudget

