// Write your code here
import ThemeContext from '../../context/ThemeContext'
import Navbar from '../Navbar'
import './index.css'

const NotFound = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      return (
        <div>
        <Navbar />
          {isDarkTheme ? (
            <div className="dark-con">
              <img
                src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
                alt="not found"
              />
              <h1 className="head">Lost Your Way?</h1>
              <p className="descript">
                WEe cannot seem to find the page you are looking for
              </p>
            </div>
          ) : (
            <div className="light-con">
              <img
                src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
                alt="not found"
              />
              <h1 className="head">Lost Your Way?</h1>
              <p className="descript">
                We cannot seem to find the page you are looking for
              </p>
            </div>
          )}
        </div>
      )
    }}
  </ThemeContext.Consumer>
)
export default NotFound
