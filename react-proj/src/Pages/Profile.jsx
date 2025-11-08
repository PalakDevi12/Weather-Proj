import './Profile.css'
const Profile=()=>{
    return(
        <>
        <div>
         <h1 style={{ fontSize:"30px", marginLeft:"80px", color:"blue"}}>Profile & Settings</h1>
         <p style={{ marginLeft:"80px"}}>Manage your account and preferences</p>
        </div>
        <div style={{ textAlign:"center", boxShadow: "0 4px 8px 0 grey, 0 6px 20px 0 grey", padding: "20px", borderRadius: "10px", marginBottom:"80px",marginTop:"50px", width:"1070px", display:"flex",flexDirection:"column", alignItems:"center", margin:"auto"}}>
        <div  style={{backgroundColor:"blue", borderRadius:"50%" , color:"white",  fontSize:"50px", marginTop:"10px" ,width:"100px"}}>A</div>
        <p style={{fontSize:"15px"}}>admin@gmail.com</p>
        <p style={{fontSize:"15px"}}>📍Location  not available <b>.</b> Member since November 2025</p>
          <div className="d-flex gap-2 mt-2">
                          <button  style={{ border:"2px solid  blue", backgroundColor:"white", color:"blue" , borderRadius:"5px", padding:"5px"}} >✏️Edit Profile</button>
                    <button style={{ border:"2px solid  blue", backgroundColor:"white", color:"blue" , borderRadius:"5px", padding:"5px"}}>❓Sign Out</button>
           </div>
        </div>
        <br />
        {/* form */}
                <div style={{ textAlign:"center", boxShadow: "0 4px 8px 0 grey, 0 6px 20px 0 grey", padding: "20px", borderRadius: "10px", marginBottom:"80px",marginTop:"50px", width:"1070px", display:"flex",flexDirection:"column", alignItems:"center", margin:"auto"}}>
        <div  style={{backgroundColor:"blue", borderRadius:"50%" , color:"white",  fontSize:"50px", marginTop:"10px" ,width:"100px" , marginBottom:"20px"}}>A</div>
            <input type="text" name="" id=""  placeholder=" enter  your name"  style={{width:"1030px"}}/>
            <input type="email" name="" id="" placeholder="enter  your gmail" style={{width:"1030px", marginTop:"20px"}} />
          <div className="d-flex gap-2 mt-4">
                          <button  style={{ border:"2px solid  blue", backgroundColor:"white", color:"blue" , borderRadius:"5px", padding:"5px"}} >✅Save</button>
                    <button style={{ border:"2px solid  blue", backgroundColor:"white", color:"blue" , borderRadius:"5px", padding:"5px"}}>❌Cancel</button>
           </div>
        </div>
        <br />
        {/* display */}
        <div class="settings-container">
  <div class="settings-card">
    <h2>🎨 Display Settings</h2>

    <div class="settings-section">
      <h3>Dark Mode</h3>
      <p>Switch to dark theme</p>
      <label class="switch">
        <input type="checkbox" />
        <span class="slider"></span>
      </label>
    </div>

    <div class="settings-section">
      <h3>Temperature Units</h3>
      <div class="temp-toggle">
        <input type="radio" id="fahrenheit" name="temp" checked />
        <label for="fahrenheit">°F Fahrenheit</label>

        <input type="radio" id="celsius" name="temp" />
        <label for="celsius">°C Celsius</label>
      </div>
    </div>
  </div>

  <div class="settings-card">
    <h2>🔒 Privacy & Permissions</h2>

    <div class="settings-section">
      <div class="label-text">
        <h3>Location Access</h3>
        <p>Allow location-based suggestions</p>
      </div>
      <label class="switch">
        <input type="checkbox" />
        <span class="slider"></span>
      </label>
    </div>

    <div class="settings-section">
      <div class="label-text">
        <h3>Push Notifications</h3>
        <p>Get notified about new places</p>
      </div>
      <label class="switch">
        <input type="checkbox" checked />
        <span class="slider"></span>
      </label>
    </div>

    <div class="settings-section">
      <div class="label-text">
        <h3>Auto Suggestions</h3>
        <p>Automatic weather-based recommendations</p>
      </div>
      <label class="switch">
        <input type="checkbox" checked />
        <span class="slider"></span>
      </label>
    </div>
  </div>
</div>


        <br />
        {/* favorites */}
        <div 
  className="container" 
  style={{ boxShadow: "0 4px 8px 0 grey, 0 6px 20px 0 grey", width:"1080px", padding: "20px",borderRadius: "10px", marginBottom:"80px",marginTop:"50px",}}
>
  <h3>📊Your Activity</h3>

  <div className="row text-primary" style={{ textAlign:'center'}}>
    <div className="col-3"><h1>0</h1></div>
    <div className="col-3"><h1>0</h1></div>
    <div className="col-3"><h1>0</h1></div>
    <div className="col-3"><h1>0.0</h1></div>
  </div>

  <div className="row"  style={{ textAlign:'center'}}>
    <div className="col-3"><p>Places Saved</p></div>
    <div className="col-3"><p>Categories Explore</p></div>
    <div className="col-3"><p>Avg Rating of Saved</p></div>
    <div className="col-3"><p>Days Active</p></div>
  </div>
</div> <br />
        </>
    )
}
export default Profile