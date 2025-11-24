import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Authcontext from "../Context/Authcontext";
import "./Profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(Authcontext);
  const currentUser = user || JSON.parse(localStorage.getItem("currentUser"));

  function handleSignOut() {
    logout(); // clear from context + localStorage
    navigate("/login"); // go to login page
  }

  return (
    <>
      <Navbar />
      <div>
        <h1
          style={{
            fontSize: "30px",
            marginLeft: "80px",
            color: "blue",
            marginTop: "30px",
          }}
        >
          Profile & Settings
        </h1>
        <p style={{ marginLeft: "80px" }}>Manage your account and preferences</p>
      </div>

      <div
        style={{
          textAlign: "center",
          boxShadow: "0 4px 8px 0 grey, 0 6px 20px 0 grey",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "80px",
          marginTop: "50px",
          width: "1070px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          margin: "auto",
        }}
      >
        <div
          style={{
            backgroundColor: "blue",
            borderRadius: "50%",
            color: "white",
            fontSize: "50px",
            marginTop: "10px",
            width: "100px",
          }}
        >
          {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : "?"}
        </div>

        <h2>{currentUser?.name || "User name"}</h2>
        <p style={{ fontSize: "15px" }}>{currentUser?.email || "Email not found"}</p>
        <p style={{ fontSize: "15px" }}>
          📍 Location not available • Member since November 2025
        </p>

        <div className="d-flex gap-2 mt-2">
          <button
            onClick={() => navigate("/edit-profile")}
            style={{
              border: "2px solid blue",
              backgroundColor: "white",
              color: "blue",
              borderRadius: "5px",
              padding: "5px",
              marginRight: "10px",
            }}
          >
            ✏️ Edit Profile
          </button>

          <button
            onClick={handleSignOut}
            style={{
              border: "2px solid blue",
              backgroundColor: "white",
              color: "blue",
              borderRadius: "5px",
              padding: "5px",
            }}
          >
            ❌ Sign Out
          </button>
        </div>
      </div>

      {/* Settings Section */}
      <div className="settings-container">
        <div className="settings-card">
          <h2>🎨 Display Settings</h2>

          <div className="settings-section">
            <h3>Dark Mode</h3>
            <p>Switch to dark theme</p>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          <div className="settings-section">
            <h3>Temperature Units</h3>
            <div className="temp-toggle">
              <input type="radio" id="fahrenheit" name="temp" defaultChecked />
              <label htmlFor="fahrenheit">°F Fahrenheit</label>

              <input type="radio" id="celsius" name="temp" />
              <label htmlFor="celsius">°C Celsius</label>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <h2>🔒 Privacy & Permissions</h2>

          <div className="settings-section">
            <div className="label-text">
              <h3>Location Access</h3>
              <p>Allow location-based suggestions</p>
            </div>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          <div className="settings-section">
            <div className="label-text">
              <h3>Push Notifications</h3>
              <p>Get notified about new places</p>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          <div className="settings-section">
            <div className="label-text">
              <h3>Auto Suggestions</h3>
              <p>Automatic weather-based recommendations</p>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* Activity Section */}
      <div
        className="container"
        style={{
          boxShadow: "0 4px 8px 0 grey, 0 6px 20px 0 grey",
          width: "1080px",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "80px",
          marginTop: "50px",
        }}
      >
        <h3>📊Your Activity</h3>

        <div className="row text-primary" style={{ textAlign: "center" }}>
          <div className="col-3">
            <h1>0</h1>
          </div>
          <div className="col-3">
            <h1>0</h1>
          </div>
          <div className="col-3">
            <h1>0</h1>
          </div>
          <div className="col-3">
            <h1>0.0</h1>
          </div>
        </div>

        <div className="row" style={{ textAlign: "center" }}>
          <div className="col-3">
            <p>Places Saved</p>
          </div>
          <div className="col-3">
            <p>Categories Explored</p>
          </div>
          <div className="col-3">
            <p>Avg Rating of Saved</p>
          </div>
          <div className="col-3">
            <p>Days Active</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
