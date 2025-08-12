import { useContext } from 'react';
import { Button } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';
import { LangContext } from '../context/LangContext';
import logo from '../images/logo.png'
import '../assets/css/style.css'
const Header = () => {
  const [lang, setLang] = useContext(LangContext);
  return (
    <nav className="navbar navbar-expand-lg ">
      <a className="navbar-brand" href="#">
        <img src={logo} width={100} alt="Logo" />
      </a>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon" />
      </button>
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <NavLink className="nav-link" to="/">
              Home
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/shop">
              Shop
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/product">
              Product
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/blog">
              Blog
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/pages">
              Pages
            </NavLink>
          </li>
        </ul>
        <div>
          <Button variant="warning" onClick={() => {
            lang === "az" ? setLang('en') : setLang('az')
          }}>{lang === "az" ? "AZ" : "EN"}</Button>
        </div>
      </div>
    </nav>
  );
};

export default Header;