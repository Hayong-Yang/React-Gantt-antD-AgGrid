import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import DashboardPage from './pages/DashboardPage'
import GanttPage from './pages/GanttPage'
import HomePage from './pages/HomePage'

const routeRegistry = [
  { key: 'home', path: '/', component: HomePage },
  { key: 'dashboard', path: '/dashboard', component: DashboardPage },
  { key: 'gantt', path: '/gantt', component: GanttPage },
]

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {routeRegistry.map((route) => {
          const Component = route.component
          return <Route key={route.key} path={route.path} element={<Component />} />
        })}
      </Routes>
    </BrowserRouter>
  )
}

export default App
