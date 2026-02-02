import '../styles/BurnSummary.css'

function BurnSummary({ data }) {
  const duration = parseFloat(data.duration) || 0
  const caloriesPerMinute = parseFloat(data.caloriesPerMinute) || 0
  const totalBurn = duration * caloriesPerMinute

  return (
    <div className="burn-summary">
      <div className="summary-header">
        <span className="icon">📊</span>
        <h2>Workout Summary</h2>
      </div>

      <div className="summary-content">
        {!data.duration || !data.caloriesPerMinute ? (
          <div className="empty-state">
            <p>Enter workout details to see summary</p>
          </div>
        ) : (
          <div className="summary-data">
            <div className="data-item">
              <span className="label">Exercise:</span>
              <span className="value">{data.exerciseName || 'N/A'}</span>
            </div>
            <div className="data-item">
              <span className="label">Duration:</span>
              <span className="value">{duration} min</span>
            </div>
            <div className="data-item">
              <span className="label">Calories/Min:</span>
              <span className="value">{caloriesPerMinute}</span>
            </div>
            <div className="total-calories">
              <span>Total Burn:</span>
              <span className="amount">{totalBurn.toFixed(2)} cal</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BurnSummary
