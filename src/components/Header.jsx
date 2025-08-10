import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ padding: '10px', background: '#2c3e50', color: 'white' }}>
      <h2>📚 Granthalayam</h2>
      <nav>
        <Link to="/" style={{ marginRight: '10px', color: 'white' }}>Login</Link>
      </nav>
    </header>
  );
}
