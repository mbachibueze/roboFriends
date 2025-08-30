import { Component } from "react";
import { Cardlist } from "../components/robots";
import Searchbox from "../components/searchbox";
import Scroll from "../components/scroll";
import ErrorBoundary from "../components/ErrorBoundary";


class App extends Component {
  constructor() {
    super()
    this.state = {
      robots: [],
      searchfield: '',
      date: new Date()
    }
  }

  componentDidMount() {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => this.setState({robots: users}));

    this.timerID = setInterval(() => this.setState({
      date: new Date()
    }), 1000);
  }

  // componentWillUnmount() {
  //   clearInterval(this.timerID);
  // }


  onSearchChange = (event) => {
    this.setState({ searchfield: event.target.value })
  }
  
  render() {
    const { robots, searchfield, date } = this.state;
    const fitleredRobots = robots.filter(robot => {
      return robot.email.toLowerCase().includes(searchfield.toLowerCase()) || robot.name.toLowerCase().includes(searchfield.toLowerCase()) || robot.phone.toLowerCase().includes(searchfield.toLowerCase()); 
    })
    return !robots.length ?
       <h1>Loading</h1> :
      (
     <div className="tc">
        <h1 className='f1'>RoboFriends</h1>
        <Searchbox searchChange={this.onSearchChange} />
        <h2>{date.toLocaleTimeString()}</h2>
        <Scroll>
          <ErrorBoundary>
            <Cardlist robots={fitleredRobots} />
          </ErrorBoundary>
        </Scroll>
     </div>
    );
    }
  }

export default App;