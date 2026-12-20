import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Header() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`)
  }

  return (
    <header className="store-header">
      <Link to="/" className="logo">
        <span></span> Chennai Daily Fresh
      </Link>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search..."
        />
        <button type="submit"></button>
      </form>

      <nav className="header-nav">
        <span className="cart-icon"></span>
        <Link to="/orders">Orders</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    </header>
  )
}
