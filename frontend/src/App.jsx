import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import PatientDashboard from './pages/PatientDashboard'
import './App.css'

function App() {
  const [user, setUser] = useState(null)

  const handleLogout = () => {
    setUser(null)
  }

  if (!user) {
    return <LoginPage onLogin={setUser} />
  }

  return (
    <div className="app-container">
      <nav className="navbar">
        <h2>Hospital Portal</h2>
        <div className="nav-user">
          <span className="user-greeting">{user.username} ({user.role})</span>
          <button className="logout-btn" onClick={handleLogout}>Log Out</button>
        </div>
      </nav>
      
      {user.role === 'ADMIN' && <AdminDashboard />}
      {user.role === 'DOCTOR' && <DoctorDashboard user={user} />}
      {user.role === 'PATIENT' && <PatientDashboard user={user} />}
    </div>
  )
}

export default App
