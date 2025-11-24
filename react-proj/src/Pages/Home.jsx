import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useContext } from "react";
import Authcontext from "../Context/Authcontext";
import "./LoginData.css"; 
import Locationcontext from "../Context/Locationcontext";

const Home = () => {
  const { isLoggedIn } = useContext(Authcontext);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const name = currentUser ? currentUser.name || currentUser.email : "User";
  
  const { getLocation, location, address, weather } = useContext(Locationcontext);

  return (
    <>
      <Navbar />

      {isLoggedIn ? (
        <div className="container inf">
          <div className="row">
            <div className="Logindata">
              <h1>📍 Enable Location Access</h1>
              <p className="para">
                To provide personalized recommendations and discover places near you,
                LocalLens needs access to your location.
              </p>
              <button className="data data-primary" onClick={getLocation}>
                Enable Location
              </button>
              <button className="data bg-light text-black">Maybe Later</button>
            </div>
          </div>

          <div className="Data">
            <div className="row Data1">

              <div className="col-8">
                <h1 className="data1">Welcome, {name} 👋</h1>

                <p className="data2">
                  {!location.latitude
                    ? "📍 Getting your location... Your personalized local guide."
                    : `📍 ${address.city}, ${address.country}`}
                </p>
              </div>

              <div className="col-4 data3">
                <p className="data4">🌤</p>
                <p className="data5">Weather unavailable</p>
                <p style={{ fontSize: "30px" }}>---</p>
                <h3 className="data6">Enable Location for Weather</h3>
              </div>

            </div>
          </div>
        </div>
      ) : (

        <div className="header">
          <div className="text-center pt-2" style={{ fontSize: "100px" }}>
            🔒
          </div>
          <div className="text-center" style={{ fontSize: "50px" }}>
            <h2>Authentication Required</h2>
          </div>
          <div className="text-center" style={{ fontSize: "25px" }}>
            <p>
              Please log in to access LocalLens features and discover amazing
              places near you.
            </p>
            <Link className="btn btn-primary" to="/Login">
              🔐 Go to Login
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
