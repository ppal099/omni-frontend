import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api.js'
import { clearToken } from '../auth.js'

export default function Dashboard() {
  const [data, setData] = useState(null)
  const navigate = useNavigate()

  // Load dashboard data once when the page opens (api.js sends the JWT)
  useEffect(() => {
    api('/dashboard')
      .then(setData)
      .catch(() => {
        // Token is invalid or expired: go back to login
        clearToken()
        navigate('/login')
      })
  }, [navigate])

  async function handleLogout() {
    // Tell the API to revoke this token, then forget it here
    await api('/logout', { method: 'POST' }).catch(() => {})
    clearToken()
    navigate('/login')
  }

  if (!data) return <p className="center">Loading...</p>

  return (
    <div className="page">
      <header className="topbar">
        <strong>Omni Dashboard</strong>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <h2>{data.message}</h2>

      <div className="stats">
        <div className="card">
          <p>Total users</p>
          <h3>{data.stats.total_users}</h3>
        </div>
        <div className="card">
          <p>Your token expires at</p>
          <h3>{data.stats.token_expires_at}</h3>
        </div>
        <div className="card">
          <p>Server time</p>
          <h3>{data.stats.server_time}</h3>
        </div>
      </div>
    </div>
  )
}
