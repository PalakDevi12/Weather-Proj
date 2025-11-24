import Navbar from '../components/Navbar';
import './LoginData.css';

const LoginData = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const name = currentUser ? currentUser.name || currentUser.email : "User";

  return (
    <>
      <Navbar />

      <div className="container inf">
        <div className="row">
          <div className="Logindata">
            <h1>📍 Enable Location Access</h1>
            <p className="para">
              To provide personalized recommendations and discover places near you,
              LocalLens needs access to your location.
            </p>
            <button className="data data-primary">Enable Location</button>
            <button className="data bg-light text-black">Maybe Later</button>
          </div>
        </div>
      </div>

      <div className="Data">
        <div className="row Data1">
          <div className="col-8">
            <h1 className="data1">Welcome, {name} 👋</h1>
            <p className="data2">
              📍 Getting your location... Your personalized local guide.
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
    </>
  );
};

export default LoginData;