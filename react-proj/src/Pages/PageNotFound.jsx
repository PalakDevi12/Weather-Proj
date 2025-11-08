import "./Pagenot.css";

const PageNotFound = () => {
  return (
    <div className="page-not-found">
     <h1 style={{fontSize:"80px"}}>🗺️</h1>

      <h1>Oops! Page Not Found</h1>
      <p>
        It looks like you've wandered off the map. The page you're looking for
        doesn't exist or has been moved.
      </p>

      <div className="navigation-box">
        <p className="question">📍 Where would you like to go?</p>
        <div className="buttons">
          <button className="btn home">🏠 Home</button>
          <button className="btn explore">🗺️ Explore Places</button>
          <button className="btn favorite">⭐ My Favorites</button>
        </div>
      </div>

      <p className="error-text">Error Code: 404 - Page Not Found</p>

      <button className="go-back">← Go Back</button>
    </div>
  );
};

export default PageNotFound;
