// Write your code here

import {Component} from 'react'

import './index.css'

class EvenOddApp extends Component {
  state = {count: 0}

  randomNumgen = () => {
    this.setState(prevState => {
      const randomNumber = Math.floor(Math.random() * 101)
      const newCount = prevState.count + randomNumber

      return {
        count: newCount > 100 ? 100 : newCount,
      }
    })
  }

  render() {
    const {count} = this.state
    return (
      <div>
        <h1>Count {count}</h1>
        <p>Count is {count % 2 === 0 ? 'Even' : 'Odd'}</p>
        <button onClick={this.randomNumgen} type="button">
          Increment
        </button>
        <p>*Increase By Random Number Between 0 to 100</p>
      </div>
    )
  }
}
export default EvenOddApp
