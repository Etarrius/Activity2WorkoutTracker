import { useState } from 'react'
import './App.css'
import WorkoutForm from './components/WorkoutForm'
import BurnSummary from './components/BurnSummary'

function App() {
  const [formData, setFormData] = useState({
    exerciseName: '',
    duration: '',
    caloriesPerMinute: ''
  })

  const handleDataChange = (data) => {
    setFormData(data)
  }

  const handleClear = () => {
    setFormData({
      exerciseName: '',
      duration: '',
      caloriesPerMinute: ''
    })
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>Workout Tracker</h1>
        <p className="subtitle">Enter workout details to calculate calories burned</p>
      </div>

      <div className="card-wrapper">
        <div className="main-container">
          <WorkoutForm onDataChange={handleDataChange} onClear={handleClear} />
          <BurnSummary data={formData} />
        </div>
      </div>
    </div>
  )
}

export default App
