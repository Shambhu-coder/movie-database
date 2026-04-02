import { Component } from 'react'
import { withRouter } from 'react-router-dom'

const IMG_BASE = 'https://image.tmdb.org/t/p/w342'
const FALLBACK = 'https://via.placeholder.com/342x513?text=No+Image'

class MovieCard extends Component {
  onViewDetails = () => {
    const { movie, history } = this.props
    history.push(`/movie/${movie.id}`)
  }

  render() {
    const { movie } = this.props
    const { title, poster_path, vote_average } = movie
    return (
      <div className="movie-card">
        <img
          src={poster_path ? `${IMG_BASE}${poster_path}` : FALLBACK}
          alt={title}
          loading="lazy"
        />
        <div className="card-info">
          <p className="card-title">{title}</p>
          <p className="card-rating">⭐ {vote_average?.toFixed(1)} <span>/ 10</span></p>
          <button type="button" className="btn-view" onClick={this.onViewDetails}>
            View Details
          </button>
        </div>
      </div>
    )
  }
}

export default withRouter(MovieCard)