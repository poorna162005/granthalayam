import React, { useState, useMemo } from 'react'
import { BOOKS } from '../data/books'

export default function Books(){
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('title')

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    return BOOKS.filter(b => b.title.toLowerCase().includes(s) || b.author.toLowerCase().includes(s))
      .sort((a,b) => {
        if(sort === 'title') return a.title.localeCompare(b.title)
        if(sort === 'author') return a.author.localeCompare(b.author)
        if(sort === 'year') return b.year - a.year
        return 0
      })
  }, [q, sort])

  return (
    <div className="page-container fade-in">
      <div style={{ maxWidth:1100, margin:'0 auto' }}>
        <div className="space-between">
          <div>
            <h2 className="title">Books</h2>
            <div className="subtitle">Browse and search the book catalog</div>
          </div>
          <div style={{ display:'flex', gap:12, alignItems:'center' }}>
            <input placeholder="Search title or author..." value={q} onChange={e => setQ(e.target.value)} />
            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="title">Sort: Title</option>
              <option value="author">Sort: Author</option>
              <option value="year">Sort: Year</option>
            </select>
            <button className="btn">Add Book</button>
          </div>
        </div>

        <div className="card" style={{ marginTop:12 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Year</th>
                <th>Copies</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id}>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.year}</td>
                  <td>{b.copies}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div style={{ padding:18, color:'var(--muted)' }}>No results</div>}
        </div>
      </div>
    </div>
  )
}
