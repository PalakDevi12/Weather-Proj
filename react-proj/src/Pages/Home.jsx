import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"
const Home=()=>{

    return(
        <>
        <Navbar /> 
        <div className="header">
       <div className=" text-center  pt-2" style={{fontSize:"100px"}}>
        🔒
       </div>
       <div className="text-center" style={{fontSize:"50px"}}>
        <h2>Authentication Required</h2>
       </div>
       <div className="text-center" style={{fontSize:"25px"}}>       
         <p>Please log in the access Locallens features and discover amazing places <br />near you</p>
         {/* <button className="btn btn-primary">Go to Login</button> */}
                 <Link className="btn btn-primary" to="/Login" type="submit">🔒Go to Login</Link>

</div>
        </div>

        </>
    )
}

export default Home