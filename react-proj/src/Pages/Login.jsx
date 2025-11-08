import './Login.css'
const Login=()=>{
    return(
        <>
        <div className='Form'>
        <div className="form">
<h1 className='form1'>📍LocalLens</h1>
              <h4  className='form2'>Welcome Come!</h4>
              <p className='form3'>Sign in to discover amazing places near you</p>
           </div>

            <form  className="text-center">
                <label>Email Address :</label><br />
              <input className="Email " placeholder="Enter your email"/><br />
              <label>Password :</label><br />
              <input className="Password" placeholder="Enter your password"/><br />
              <button className='btn-sign'>Sign In</button>
              <p>Don't have an account</p>
              <button className='btn-create'>Create Account</button>
            </form>
              </div>
              <br /><br/>
              <div className=" container-fluid location">
            <div className="row location0 pb-2">
                <div className="col-4 loaction1">
                 <p className='loc1 pt-4 '>🌤️</p>
                 <p className='loc2'>Weather-based <br />suggestions</p>
                </div>
                <div className="col-4">
                     <p className='loc3 pt-4'>📍</p>
                 <p className='loc4'>Location-based<br />suggestions</p>
                </div>
                <div className="col-4">
                    <p className='loc5 pt-4'>⭐</p>
                      <p className='loc6'>Saved your favorites</p>
                </div>
            </div>
        </div>

        </>
    )
}
export default Login;