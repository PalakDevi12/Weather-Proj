import Navbar from '../components/Navbar';
import './Favorites.css'
const Favorites=()=>{
    return(
        <>
        <Navbar/>
         <div className="favorites">
          <h2 className='text-primary'style={{fontWeight:"bold" ,marginLeft:"80px",marginTop:"30px"}}>Your Favorites</h2>
          <p style={{marginLeft:"80px"}}>Places you love will appear here</p>
          <div className="conatiner-fluid ">
            <p className="fav1">⭐</p>
            <h1 className='fav2'>No favorites yet</h1>
            <p className='fav3'>Start exploring save your favorite places to see them here!</p>
            <button className='fav4 '>Discover Places</button>
          </div>
         </div>


         <p>You have 2 Saved Places</p>
         <div className="parent-sort">
         <div className="sort d-flex align-items-center gap-2">
  <h6 className="m-0">Sort by:</h6>
  <select className="custom-select">
    <option>Recently Added</option>
    <option>Highest Rated</option>
    <option>Most Popular</option>
  </select>
</div>

<button className='exp-btn'> 🌏Explore List</button>
            </div>
            
<div className="card" style={{width:"18rem", marginTop:"10px",  marginBottom:"30px",marginLeft:"30px"}}>
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnNTa9ZAzNu1aFgqYorjpbwRrSnErBDPYfhQ&s" className="card-img-top" alt="..."/>
  <div className="card-body">
    <div className="row">
        <div className="col-6">
                <h5 className="card-title">Indaia Oil</h5>
        </div>
        <div className="col-6">
            <button className='btn btn-primary'>Amently</button>
        </div>
    </div>
    <p className="card-text">Popular local spot:indian Oil</p>
    <div className="row">
<div className="col-6">⭐4.03358724140776</div>
    <div className="col-6">2582ft</div>
    <p>📔Saved on nov6,2005</p>
    </div>
    <div className="d-flex gap-2 mt-2">
  <a href="#" className="btn btn-outline-primary">👀 View</a>
  <a href="#" className="btn btn-outline-primary">🕰️ Directions</a>
</div>
  </div>
</div>

<div 
  className="container" 
  style={{ boxShadow: "0 4px 8px 0 grey, 0 6px 20px 0 grey", padding: "20px", borderRadius: "10px", marginBottom:"80px",marginTop:"50px",}}
>
  <h3>Your Exploration Status</h3>

  <div className="row text-primary" style={{ textAlign:'center'}}>
    <div className="col-3"><h1>2</h1></div>
    <div className="col-3"><h1>1</h1></div>
    <div className="col-3"><h1>4</h1></div>
    <div className="col-3"><h1>2</h1></div>
  </div>

  <div className="row"  style={{ textAlign:'center'}}>
    <div className="col-3"><p>Favourite</p></div>
    <div className="col-3"><p>Categories</p></div>
    <div className="col-3"><p>Avg Rating</p></div>
    <div className="col-3"><p>Places Saved</p></div>
  </div>
</div>
 <div className="quick-actions">
        <h4>Quick Actions</h4>
        <div className="actions-buttons">
          <button className="action-btn map">
            🗺️ View All on Map
          </button>
          <button className="action-btn share">
            📱 Share List
          </button>
          <button className="action-btn similar">
            🎯 Find Similar Places
          </button>
        </div>
      </div>
   
        </>
    )
}
export default Favorites;

