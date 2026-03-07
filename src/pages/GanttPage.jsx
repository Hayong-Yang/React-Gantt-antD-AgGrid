import { Link } from 'react-router-dom'

function GanttPage() {
  return (
    <main className="page">
      <h1>Gantt</h1>
      <p>Route key: gantt</p>
      <Link to="/dashboard">Go to Dashboard</Link>
    </main>
  )
}

export default GanttPage
