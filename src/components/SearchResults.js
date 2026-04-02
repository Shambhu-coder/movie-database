import { Component } from 'react'
import MovieCard from './MovieCard'

const API_KEY = process.env.REACT_APP_TMDB_KEY

class SearchResults extends Component {
  state = { movies: [], page: 1, totalPages: 1, loading: true }

  componentDidMount() {
    this.fetchSearch(1)
  }

  componentDidUpdate(prev) {
    if (prev.query !== this.props.query) {
      this.fetchSearch(1)
    }
  }

  fetchSearch = async page => {
    this.setState({ loading: true })
    try {
      const { query } = this.props
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=${page}`
      )
      const data = await res.json()
      this.setState({
        movies: data.results || [],
        page: data.page || 1,
        totalPages: Math.min(data.total_pages || 1, 500),
        loading: false,
      })
    } catch {
      this.setState({ loading: false })
    }
  }

  goPage = delta => {
    const { page } = this.state
    this.fetchSearch(page + delta)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  render() {
    const { query, onClear } = this.props
    const { movies, page, totalPages, loading } = this.state

    return (
      <>
        <div className="search-bar-banner">
          <h1 className="search-heading">Search Results for <span>"{query}"</span></h1>
          <button className="clear-btn" onClick={onClear}>✕ Clear</button>
        </div>
        {loading ? (
          <div className="loader">Searching...</div>
        ) : movies.length === 0 ? (
          <div className="loader">No results found for "{query}"</div>
        ) : (
          <>
            <div className="movie-grid">
              {movies.map(m => <MovieCard key={m.id} movie={m} />)}
            </div>
            {totalPages > 1 && (
              <div className="pagination">
                <button className="page-btn" onClick={() => this.goPage(-1)} disabled={page <= 1}>← Prev</button>
                <span className="page-info">Page {page} of {totalPages}</span>
                <button className="page-btn" onClick={() => this.goPage(1)} disabled={page >= totalPages}>Next →</button>
              </div>
            )}
          </>
        )}
      </>
    )
  }
}

export default SearchResults