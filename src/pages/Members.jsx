import React, { useState } from 'react'
import { MEMBERS } from '../data/members'

export default function Members(){
  const [q, setQ] = useState('')
  const filtered = MEMBERS.filter(m => m.name.toLowerCase().includes(q.trim().toLowerCase()))

  return (
    <div className="page-container fade-in">
      <div style={{ maxWidth:1100, margin:'0 auto' }}>
        <div className="space-between">
          <div>
            <h2 className="title">Members</h2>
            <div className="subtitle">Registered library members</div>
          </div>
          <div style={{ display:'flex', gap:12 }}>
            <input placeholder="Search member..." value={q} onChange={e => setQ(e.target.value)} />
            <button className="btn">Register Member</button>
          </div>
        </div>

        <div className="card" style={{ marginTop:12 }}>
          <table className="table">
            <thead><tr><th>Name</th><th>Joined</th></tr></thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id}><td>{m.name}</td><td>{m.joined}</td></tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div style={{ padding:18, color:'var(--muted)' }}>No members found</div>}
        </div>
      </div>
    </div>
  )
}
