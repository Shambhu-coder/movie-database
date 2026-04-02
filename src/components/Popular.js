import { Component } from 'react'
import MovieList from './MovieList'

class Popular extends Component {
  render() {
    return <MovieList type="popular" title="Popular Movies" />
  }
}

export default Popular