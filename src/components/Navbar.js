import { Component } from 'react'
import { Link, withRouter } from 'react-router-dom'
import './Navbar.css'

class Navbar extends Component {
  onSubmit = e => {
    e.preventDefault()
    const { searchQuery, onSearch, history } = this.props
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim())
      history.push('/')
    }
  }

  onNavClick = () => {
    const { onClearSearch } = this.props
    onClearSearch()
  }

  render() {
    const { searchQuery, onQueryChange, location } = this.props
    const path = location.pathname

    return (
      <nav className="navbar">
        <h1 className="nav-brand" onClick={this.onNavClick}>
          <Link to="/" style={{textDecoration:'none',color:'inherit'}}>movieDB</Link>
        </h1>
        <div className="nav-links">
          <Link
            to="/"
            className={`nav-link ${path === '/' ? 'active' : ''}`}
            onClick={this.onNavClick}
          >
            Popular
          </Link>
          <Link
            to="/top-rated"
            className={`nav-link ${path === '/top-rated' ? 'active' : ''}`}
            onClick={this.onNavClick}
          >
            Top Rated
          </Link>
          <Link
            to="/upcoming"
            className={`nav-link ${path === '/upcoming' ? 'active' : ''}`}
            onClick={this.onNavClick}
          >
            Upcoming
          </Link>
        </div>
        <form className="search-form" onSubmit={this.onSubmit}>
          <input
            type="text"
            className="search-input"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={e => onQueryChange(e.target.value)}
          />
          <button type="submit" className="search-btn">Search</button>
        </form>
      </nav>
    )
  }
}

export default withRouter(Navbar)