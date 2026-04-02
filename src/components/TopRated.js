import { Component } from 'react'
import MovieList from './MovieList'

class TopRated extends Component {
  render() {
    return <MovieList type="top_rated" title="Top Rated Movies" />
  }
}

export default TopRated