import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { USERS } from '../data/users'

export default function Login({ setLoading }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function doLogin(e){
    e.preventDefault()
    setError('')
    if(!email || !password){ setError('Please enter email and password'); return }
    // simulate async auth
    setLoading && setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    setLoading && setLoading(false)

    const user = USERS.find(u => u.email === email && u.password === password)
    if(!user){
      setError('Invalid credentials. Try demo accounts (librarian@lib.com/admin@lib.com/owner@lib.com / 12345)')
      return
    }
    // save minimal session
    const session = { email: user.email, role: user.role, name: user.name }
    if(remember) localStorage.setItem('granthalayam_user', JSON.stringify(session))
    else sessionStorage.setItem('granthalayam_user', JSON.stringify(session))

    // redirect to dashboard route and let Dashboard show role-specific UI
    navigate('/dashboard')
  }

  return (
    <div className="page-container fade-in" style={{ display:'flex', justifyContent:'center', alignItems:'center', minHeight: '60vh' }}>
      <div className="card" style={{ maxWidth:960, display:'flex', gap:20 }}>
        <div style={{ flex:1, padding:18 }}>
          <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=ee0e5f7bd23da2a2b2c6c1a8f7a6d8e6" 
            alt="library" style={{ width:'100%', borderRadius:10, objectFit:'cover', height: '100%' }} />
        </div>

        <div style={{ flex:1.1, padding:18 }}>
          <h2 style={{ marginTop:0 }}>Welcome to Granthalayam</h2>
          <p className="subtitle">Enter your email and password to access your dashboard.</p>

          <form onSubmit={doLogin}>
            <div className="form-row">
              <input type="email" placeholder="Email" value={email}
                onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div className="form-row">
              <input type="password" placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
              <label style={{ display:'flex', alignItems:'center', gap:8 }}>
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
                <span style={{ fontSize:13, color:'var(--muted)' }}>Remember me</span>
              </label>
              <a style={{ fontSize:13, color:'var(--primary)' }} href="#">Forgot password?</a>
            </div>

            {error && <div style={{ color:'#b00020', marginBottom:12 }}>{error}</div>}

            <div style={{ display:'flex', gap:12 }}>
              <button className="btn" type="submit">Login</button>
              <button type="button" className="btn" style={{ background:'#fff', color:'var(--primary)', border:'1px solid rgba(81,138,190,0.12)' }}
                onClick={() => { setEmail('librarian@lib.com'); setPassword('12345') }}>
                Demo Librarian
              </button>
            </div>

            <p style={{ marginTop:12, color:'var(--muted)', fontSize:13 }}>
              Demo accounts: librarian@lib.com / admin@lib.com / owner@lib.com (password: 12345)
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
