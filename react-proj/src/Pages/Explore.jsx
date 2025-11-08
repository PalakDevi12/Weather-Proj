import'./Explore.css'
const Explore=()=>{
    return(
        <>
       
  <div class="discover">
    <div class="discover-header">
      <h2>Discover Nearby</h2>
      <button class="view-all">View All</button>
    </div>

    <div class="discover-content">
      <div class="map-icon">
        <img src="https://cdn-icons-png.flaticon.com/512/854/854878.png" alt="map icon"/>
      </div>
      <h3>No places found nearby</h3>
      <p>Enable location access to discover amazing places near you!</p>
      <button class="enable-btn">Enable Location</button>
    </div>

    <div class="discover-options">
      <h4>What would you like to do?</h4>
      <div class="option-buttons">
        <button class="option"><img src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png" alt=""/> Find Food</button>
        <button class="option"><img src="https://cdn-icons-png.flaticon.com/512/4290/4290854.png" alt=""/> Shopping</button>
        <button class="option"><img src="https://cdn-icons-png.flaticon.com/512/942/942748.png" alt=""/> Entertainment</button>
        <button class="option"><img src="https://cdn-icons-png.flaticon.com/512/190/190411.png" alt=""/> Activities</button>
      </div>
    </div>

    <button class="search-btn">🔍</button>
  </div>


        </>
    )
}
export default Explore