import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <main className="page">
      <h1>Home</h1>
      <p>Route key: home</p>
      <div>
        <Link to="/dashboard">Go to Dashboard</Link>
      </div>
      <div>
        <Link to="/gantt">Go to Gantt</Link>
      </div>
    </main>
  )
}

export default HomePage
