import { useState } from 'react'
import '../styles/WorkoutForm.css'

function WorkoutForm({ onDataChange, onClear }) {
  const [exerciseName, setExerciseName] = useState('')
  const [duration, setDuration] = useState('')
  const [caloriesPerMinute, setCaloriesPerMinute] = useState('')

  const handleExerciseNameChange = (e) => {
    setExerciseName(e.target.value)
    onDataChange({ exerciseName: e.target.value, duration, caloriesPerMinute })
  }

  const handleDurationChange = (e) => {
    const value = e.target.value
    setDuration(value)
    onDataChange({ exerciseName, duration: value, caloriesPerMinute })
  }

  const handleCaloriesPerMinuteChange = (e) => {
    const value = e.target.value
    setCaloriesPerMinute(value)
    onDataChange({ exerciseName, duration, caloriesPerMinute: value })
  }

  const handleClearLog = () => {
    setExerciseName('')
    setDuration('')
    setCaloriesPerMinute('')
    onClear()
  }

  return (
    <div className="workout-form">
      <div className="section-header">
        <span className="icon">🏃</span>
        <h2>Workout Details</h2>
      </div>

      <div className="form-group">
        <label>Exercise Name</label>
        <input
          type="text"
          placeholder="e.g., Running, Cycling"
          value={exerciseName}
          onChange={handleExerciseNameChange}
        />
      </div>

      <div className="form-group">
        <label>Duration (Minutes)</label>
        <input
          type="number"
          placeholder="Enter duration in minutes"
          value={duration}
          onChange={handleDurationChange}
        />
      </div>

      <div className="form-group">
        <label>Calories Per Minute</label>
        <input
          type="number"
          placeholder="Enter calories per minute"
          value={caloriesPerMinute}
          onChange={handleCaloriesPerMinuteChange}
        />
      </div>

      <button className="btn-clear" onClick={handleClearLog}>
        Clear Log
      </button>
    </div>
  )
}

export default WorkoutForm
