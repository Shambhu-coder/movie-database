import {Component} from 'react'
import {BrowserRouter as Router, Route, Switch} from 'react-router-dom'
import Navbar from './components/Navbar'
import Popular from './components/Popular'
import TopRated from './components/TopRated'
import Upcoming from './components/Upcoming'
import MovieDetail from './components/MovieDetail'
import SearchResults from './components/SearchResults'
import './App.css'

class App extends Component {
  state = {searchQuery: '', activeSearch: ''}

  onSearch = query => {
    this.setState({activeSearch: query})
  }

  onQueryChange = q => {
    this.setState({searchQuery: q})
  }

  onClearSearch = () => {
    this.setState({activeSearch: '', searchQuery: ''})
  }

  render() {
    const {searchQuery, activeSearch} = this.state
    return (
      <Router>
        <Navbar
          searchQuery={searchQuery}
          onQueryChange={this.onQueryChange}
          onSearch={this.onSearch}
          onClearSearch={this.onClearSearch}
        />
        <div className="page-wrapper">
          <Switch>
            <Route
              exact
              path="/"
              render={props =>
                activeSearch ? (
                  <SearchResults
                    {...props}
                    query={activeSearch}
                    onClear={this.onClearSearch}
                  />
                ) : (
                  <Popular {...props} />
                )
              }
            />
            <Route path="/top-rated" component={TopRated} />
            <Route path="/upcoming" component={Upcoming} />
            <Route path="/movie/:id" component={MovieDetail} />
          </Switch>
        </div>
      </Router>
    )
  }
}

export default App
