// Write your code here
import ThemeContext from '../../context/ThemeContext'

import Navbar from '../Navbar'

import './index.css'

const About = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      return (
        <div>
          <Navbar />
          {isDarkTheme ? (
            <div className="dark-con">
              <img
                src="https://assets.ccbp.in/frontend/react-js/about-dark-img.png"
                alt="about"
              />
              <h1 className="head">About</h1>
            </div>
          ) : (
            <div className="light-con">
              <img
                src="https://assets.ccbp.in/frontend/react-js/about-light-img.png"
                alt="about"
              />
              <h1 className="head">About</h1>
            </div>
          )}
        </div>
      )
    }}
  </ThemeContext.Consumer>
)
export default About
