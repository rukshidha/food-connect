import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg px-5 fixed-top shadow-sm">

      {/* Logo */}
      <NavLink className="navbar-brand text-white fw-bold" to="/">
        🍽 FoodConnect
      </NavLink>

      {/* Mobile Toggle */}
      <button
        className="navbar-toggler bg-light"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Links */}
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">

          <li className="nav-item">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "nav-link text-white active-link"
                  : "nav-link text-white"
              }
            >
              Home
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "nav-link text-white active-link"
                  : "nav-link text-white"
              }
            >
              About
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive
                  ? "nav-link text-white active-link"
                  : "nav-link text-white"
              }
            >
              Profile
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive
                  ? "nav-link text-white active-link"
                  : "nav-link text-white"
              }
            >
              Dashboard
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/testimonials"
              className={({ isActive }) =>
                isActive
                  ? "nav-link text-white active-link"
                  : "nav-link text-white"
              }
            >
              Testimonials
            </NavLink>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;