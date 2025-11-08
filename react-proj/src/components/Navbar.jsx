import {Link} from 'react-router-dom'
import'./Navbar.css'
const Navbar=()=>{
    return(
        <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    < Link className="navbar-brand abc" >📍LocalLens</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page"  to="/" >🏡Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to="/Explore">🕰️Explore</Link>
        </li>
         <li className="nav-item">
          < Link className="nav-link active"  to="/Favorites">⭐Favorites</Link>
        </li> <li className="nav-item">
            <Link to="/Profile"  className="nav-link active ">👤Profile</Link>
        </li>
        
      </ul>
      <form className="d-flex" role="search">
        <Link className="btn d-flex btn-outline-none" to="/Login" type="submit">🔐Login</Link>
      </form>
    </div>
  </div>
</nav>
        </>
    )
}
export default Navbar;