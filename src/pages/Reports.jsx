import React from 'react'

export default function Reports(){
  return (
    <div className="page-container fade-in">
      <div style={{ maxWidth:1100, margin:'0 auto' }}>
        <h2 className="title">Reports</h2>
        <div className="card">
          <p className="subtitle">Sample reports & stats (UI mock)</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
            <div className="card"><h3>Issued Today</h3><p style={{ fontSize:18, fontWeight:700 }}>12</p></div>
            <div className="card"><h3>Overdue</h3><p style={{ fontSize:18, fontWeight:700 }}>3</p></div>
            <div className="card"><h3>Total Books</h3><p style={{ fontSize:18, fontWeight:700 }}>542</p></div>
          </div>
        </div>
      </div>
    </div>
  )
}
