import React from 'react'
import { Link } from 'react-router-dom'

function getUser(){
  return JSON.parse(localStorage.getItem('granthalayam_user') || sessionStorage.getItem('granthalayam_user') || 'null')
}

export default function Dashboard(){
  const user = getUser()
  const role = user?.role || 'Guest'

  return (
    <div className="page-container fade-in">
      <div style={{ maxWidth:1100, margin:'0 auto' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
          <div>
            <h1 className="title">Welcome, {user?.name || 'Guest'}</h1>
            <div className="subtitle">Role: {role}</div>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
          <div className="card">
            <h3 style={{ marginTop:0 }}>Quick Links</h3>
            <ul>
              <li><Link to="/books">Books</Link></li>
              <li><Link to="/members">Members</Link></li>
              <li><Link to="/reports">Reports</Link></li>
            </ul>
          </div>

          <div className="card">
            <h3 style={{ marginTop:0 }}>Role Panel</h3>
            <p style={{ color:'var(--muted)' }}>
              {role === 'Librarian' && 'Manage books and members, issue and return books.'}
              {role === 'Admin' && 'Manage librarians and view operational reports.'}
              {role === 'Owner' && 'Manage admins and view high-level statistics.'}
            </p>
          </div>

          <div className="card">
            <h3 style={{ marginTop:0 }}>System Info</h3>
            <p style={{ color:'var(--muted)' }}>UI prototype — Phase 1. No production data yet.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
