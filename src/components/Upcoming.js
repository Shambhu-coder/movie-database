import { Component } from 'react'
import MovieList from './MovieList'

class Upcoming extends Component {
  render() {
    return <MovieList type="upcoming" title="Upcoming Movies" />
  }
}

export default Upcoming