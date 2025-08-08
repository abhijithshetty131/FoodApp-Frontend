// components/Navbar.js
import { NavLink } from "react-router-dom";
import "./navbar.css"; // CSS file for styling

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="navbar-links">
        <li>
          <NavLink
            to="/"
            className="nav-link"
            activeClassName="active-link"
            exact
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className="nav-link"
            activeClassName="active-link"
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className="nav-link"
            activeClassName="active-link"
          >
            Contact
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/login"
            className="nav-link"
            activeClassName="active-link"
          >
            Login
          </NavLink>
        </li>
      </ul>
      <div className="navbar-brand">Social Media Links</div>
    </nav>
  );
};

export default Navbar;
