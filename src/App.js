import {Component} from 'react'
import Clock from './components/Clock'

import './App.css'

class App extends Component {
  state = {
    isclicked: false,
  }

  isToggleClock = () => {
    this.setState(prevState => {
      const {isclicked} = prevState
      return {
        isclicked: !isclicked,
      }
    })
  }

  render() {
    const {isclicked} = this.state
    return (
      <div className="app-container">
        <button
          type="button"
          className="toggle-button"
          onClick={this.isToggleClock}
        >
          {isclicked ? 'Hide Clock' : 'Show Clock'}
        </button>
        {isclicked && <Clock />}
      </div>
    )
  }
}

export default App
