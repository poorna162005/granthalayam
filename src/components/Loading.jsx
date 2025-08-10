import React from 'react'

export default function Loading(){
  return (
    <div className="loading-overlay">
      <div style={{ textAlign:'center' }}>
        <div style={{
          width:80, height:80, borderRadius:20, background:'white', display:'flex',
          alignItems:'center', justifyContent:'center', boxShadow:'0 10px 30px rgba(0,0,0,0.08)'
        }}>
          <svg width="44" height="44" viewBox="0 0 50 50">
            <path fill="none" stroke="#518ABE" strokeWidth="4" strokeLinecap="round"
              d="M25 5a20 20 0 1 0 20 20" strokeDasharray="31.4 31.4">
              <animateTransform attributeName="transform" type="rotate" dur="0.9s" repeatCount="indefinite"
                from="0 25 25" to="360 25 25" />
            </path>
          </svg>
        </div>
        <div style={{ marginTop:8, color:'#111', fontWeight:600 }}>Loading…</div>
      </div>
    </div>
  )
}
