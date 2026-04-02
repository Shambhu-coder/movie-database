import { Component } from 'react'
import MovieCard from './MovieCard'

const API_KEY = process.env.REACT_APP_TMDB_KEY

const ENDPOINTS = {
  popular: page => `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
  top_rated: page => `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`,
  upcoming: page => `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`,
}

class MovieList extends Component {
  state = { movies: [], page: 1, totalPages: 1, loading: true }

  componentDidMount() {
    this.fetchMovies(1)
  }

  componentDidUpdate(prev) {
    if (prev.type !== this.props.type) {
      this.fetchMovies(1)
    }
  }

  fetchMovies = async page => {
    this.setState({ loading: true })
    try {
      const { type } = this.props
      const res = await fetch(ENDPOINTS[type](page))
      const data = await res.json()
      this.setState({
        movies: data.results || [],
        page: data.page,
        totalPages: Math.min(data.total_pages, 500),
        loading: false,
      })
    } catch {
      this.setState({ loading: false })
    }
  }

  goPage = delta => {
    const { page } = this.state
    const next = page + delta
    this.fetchMovies(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  render() {
    const { title, movies, page, totalPages, loading } = { ...this.state, title: this.props.title }
    if (loading) return <div className="loader">Loading movies...</div>
    return (
      <>
        <div className="page-header">
          <h1>{title}</h1>
        </div>
        <div className="movie-grid">
          {movies.map(m => <MovieCard key={m.id} movie={m} />)}
        </div>
        <div className="pagination">
          <button className="page-btn" onClick={() => this.goPage(-1)} disabled={page <= 1}>← Prev</button>
          <span className="page-info">Page {page} of {totalPages}</span>
          <button className="page-btn" onClick={() => this.goPage(1)} disabled={page >= totalPages}>Next →</button>
        </div>
      </>
    )
  }
}

export default MovieList