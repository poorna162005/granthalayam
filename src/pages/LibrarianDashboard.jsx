import React from 'react';
import { Link } from 'react-router-dom';

export default function LibrarianDashboard() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Librarian Dashboard</h2>
      <ul>
        <li><Link to="/books">Manage Books</Link></li>
        <li><Link to="/members">Manage Members</Link></li>
      </ul>
    </div>
  );
}
