// Write your code here
import ThemeContext from '../../context/ThemeContext'

import Navbar from '../Navbar'

import './index.css'

const Home = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      return (
        <div>
          <Navbar />
          {isDarkTheme ? (
            <div className="dark-con">
              <img
                src="https://assets.ccbp.in/frontend/react-js/home-dark-img.png"
                alt="home"
              />
              <h1 className="head">Home</h1>
            </div>
          ) : (
            <div className="light-con">
              <img
                src="https://assets.ccbp.in/frontend/react-js/home-light-img.png"
                alt="home"
              />
              <h1 className="head">Home</h1>
            </div>
          )}
        </div>
      )
    }}
  </ThemeContext.Consumer>
)
export default Home
