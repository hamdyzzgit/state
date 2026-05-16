import React, { Component } from 'react';
import UserProfile from './components/UserProfile';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Samara",
        bio: "A passionate artist that makes music for a living and is the most streamed rapper in Tunisia these past few years.",
        imgSrc: "https://www.musicinafrica.net/sites/default/files/images/article/202306/143333-1.png", 
        profession: "Rapper , Music artist,Producer"
      },
      shows: false,
      timeSinceMounted: 0
    };
    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows
    }));
  };

  render() {
    const { Person, shows, timeSinceMounted } = this.state;

    return (
      <div className="App" style={{ padding: '20px', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
        <h2>React Lifecycle & State Project</h2>
        
        <p style={{ fontWeight: 'bold', color: '#555' }}>
          Time since component mounted: {timeSinceMounted} second{timeSinceMounted !== 1 ? 's' : ''}
        </p>

        <button 
          onClick={this.toggleShow}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: shows ? '#ff4d4d' : '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            marginBottom: '20px'
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && <UserProfile person={Person} />}
      </div>
    );
  }
}

export default App;