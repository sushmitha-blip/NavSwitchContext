// Write your code here
import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'

import './index.css'

const Navbar = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value

      const onChangeTheme = event => {
        toggleTheme(event.target.value)
      }
      return (
        <nav>
          {isDarkTheme ? (
            <div className="dark-con">
              <img
                src="https://assets.ccbp.in/frontend/react-js/website-logo-dark-theme-img.png"
                alt="website logo"
              />
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <button
                    data-testid="theme"
                    type="button"
                    onClick={onChangeTheme}
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/light-theme-img.png"
                      alt="theme"
                    />
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="light-con">
              <img
                src="https://assets.ccbp.in/frontend/react-js/website-logo-light-theme-img.png"
                alt="website logo"
              />
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <button
                    data-testid="theme"
                    type="button"
                    onClick={onChangeTheme}
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/dark-theme-img.png"
                      alt="theme"
                    />
                  </button>
                </li>
              </ul>
            </div>
          )}
        </nav>
      )
    }}
  </ThemeContext.Consumer>
)
export default Navbar
