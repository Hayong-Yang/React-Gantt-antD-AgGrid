import { Link } from 'react-router-dom'

function DashboardPage() {
  return (
    <main className="page">
      <h1>Dashboard</h1>
      <p>Route key: dashboard</p>
      <Link to="/gantt">Go to Gantt</Link>
    </main>
  )
}

export default DashboardPage
