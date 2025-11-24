import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useContext } from "react";
import Authcontext from "../Context/Authcontext";

const Navbar = () => {
  const { isLoggedIn, logout } = useContext(Authcontext);
  const navigate = useNavigate();

  function handleLogout() {
    logout(); // clears context + localStorage
    navigate("/login"); // go to login page
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand abc" to="/">
            📍LocalLens
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" to="/">
                  🏡 Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link active" to="/Explore">
                  🕰️ Explore
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link active" to="/Favorites">
                  ⭐ Favorites
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link active" to="/Profile">
                  👤 Profile
                </Link>
              </li>
            </ul>

            {/* 🔐 Login / Logout button */}
            <div className="d-flex align-items-center">
              {isLoggedIn ? (
                <button
                  className="btn btn-outline-primary"
                  type="button"
                  onClick={handleLogout}
                >
                  🚪 Logout
                </button>
              ) : (
                <Link className="btn btn-outline-primary" to="/Login">
                  🔐 Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
