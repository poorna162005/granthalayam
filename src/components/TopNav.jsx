import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function TopNav(){
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  function handleLogout(){
    // clear session
    localStorage.removeItem('granthalayam_user')
    navigate('/')
    window.location.reload()
  }

  const user = JSON.parse(localStorage.getItem('granthalayam_user') || 'null')

  return (
    <header className="topnav">
      <div className="brand">
        <div className="logo">📚 Granthalayam</div>
        <div className="subtitle" style={{ color:'rgba(255,255,255,0.9)' }}>Library Management</div>
      </div>

      <nav>
        <button className="hamburger" onClick={() => setOpen(!open)}>☰</button>
        <div className="navlinks" style={{ display: open ? 'flex' : undefined }}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/books">Books</Link>
          <Link to="/members">Members</Link>
          <Link to="/reports">Reports</Link>
          {user ? (
            <button className="nav-cta" onClick={handleLogout}>Logout</button>
          ) : (
            <Link to="/" className="nav-cta">Login</Link>
          )}
        </div>
      </nav>
    </header>
  )
}
