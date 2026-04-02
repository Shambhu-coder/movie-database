import { Component } from 'react'

const API_KEY = process.env.REACT_APP_TMDB_KEY
const IMG_BASE = 'https://image.tmdb.org/t/p/w342'
const IMG_CAST = 'https://image.tmdb.org/t/p/w185'
const FALLBACK = 'https://via.placeholder.com/342x513?text=No+Image'
const CAST_FALLBACK = 'https://via.placeholder.com/185x278?text=No+Photo'

class MovieDetail extends Component {
  state = { movie: null, cast: [], loading: true }

  componentDidMount() {
    const { id } = this.props.match.params
    this.fetchAll(id)
  }

  fetchAll = async id => {
    try {
      const [mRes, cRes] = await Promise.all([
        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`),
        fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`),
      ])
      const movie = await mRes.json()
      const credits = await cRes.json()
      this.setState({ movie, cast: (credits.cast || []).slice(0, 20), loading: false })
    } catch {
      this.setState({ loading: false })
    }
  }

  fmtRuntime = mins => {
    if (!mins) return 'N/A'
    return `${Math.floor(mins / 60)}h ${mins % 60}m`
  }

  render() {
    const { movie, cast, loading } = this.state
    const { history } = this.props

    if (loading) return <div className="loader">Loading details...</div>
    if (!movie) return <div className="loader">Movie not found.</div>

    const {
      title, poster_path, vote_average, runtime,
      genres, release_date, overview,
    } = movie

    return (
      <div className="detail-page">
        <button className="back-btn" onClick={() => history.goBack()}>← Back</button>
        <div className="detail-hero">
          <img
            src={poster_path ? `${IMG_BASE}${poster_path}` : FALLBACK}
            alt={title}
          />
          <div className="detail-info">
            <h1>{title}</h1>
            <div className="detail-meta">
              <span className="meta-tag rating">⭐ {vote_average?.toFixed(1)} / 10</span>
              <span className="meta-tag">🕒 {this.fmtRuntime(runtime)}</span>
              <span className="meta-tag">📅 {release_date}</span>
              {(genres || []).map(g => (
                <span key={g.id} className="meta-tag">{g.name}</span>
              ))}
            </div>
            <p className="detail-overview">{overview}</p>
          </div>
        </div>

        {cast.length > 0 && (
          <>
            <h2 className="section-title"><span>Cast</span> Members</h2>
            <div className="cast-grid">
              {cast.map(c => (
                <div key={c.id} className="cast-card">
                  <img
                    src={c.profile_path ? `${IMG_CAST}${c.profile_path}` : CAST_FALLBACK}
                    alt={c.name}
                    loading="lazy"
                  />
                  <div className="cast-info">
                    <p className="cast-name">{c.original_name}</p>
                    <p className="cast-char">{c.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    )
  }
}

export default MovieDetail