import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import TopNav from './components/TopNav'
import Footer from './components/Footer'
import Loading from './components/Loading'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Books from './pages/Books'
import Members from './pages/Members'
import Reports from './pages/Reports'

export default function App(){
  const [loading, setLoading] = useState(false)

  return (
    <div className="app">
      <TopNav />
      {loading && <Loading />}
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Login setLoading={setLoading} />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/books" element={<Books />} />
          <Route path="/members" element={<Members />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
