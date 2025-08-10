import React from 'react'

export default function Footer(){
  return (
    <footer style={{ padding:'18px 24px', marginTop:18 }}>
      <div style={{ maxWidth:1100, margin:'0 auto', color:'rgba(0,0,0,0.6)', fontSize:13 }}>
        © {new Date().getFullYear()} Granthalayam — Library Management System. Built for Phase 1.
      </div>
    </footer>
  )
}
