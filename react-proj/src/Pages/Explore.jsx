import React, { useContext } from "react";
import "./EXplore.css";
import Navbar from "../components/Navbar";
import { Navigate } from "react-router-dom";
import Locationcontext from "../Context/Locationcontext";

const Explore = () => {
 
  const { explore, getLocation } = useContext(Locationcontext);

  // FIXED: explore fallback
  const filteredPlaces = (explore || []).filter((place) => {
    return place?.properties?.name !== undefined;
  });

  console.log("filtered: ", filteredPlaces);

  return (
    <>
      {filteredPlaces.length > 0 ? (
        filteredPlaces.map((place) => {
          return (
            // REMOVED fragment and kept your card as-is
            <div
              key={place.properties.name}
              className="col-12 col-sm-6 col-lg-4 col-xl-3"
            >
              <div className="card h-100 shadow-sm position-relative border-0">
                <button
                  className="btn btn-sm position-absolute top-0 end-0 m-2 p-0 d-flex align-items-center justify-content-center"
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    border: "1px solid #ff6b6b",
                    color: "#ff6b6b",
                    backgroundColor: "white",
                    fontSize: "16px",
                    zIndex: 10,
                  }}
                >
                  ×
                </button>

                <div
                  className="position-relative overflow-hidden"
                  style={{ height: "180px" }}
                >
                  <img
                    // FIXED: added src
                    src={
                      place?.properties?.image ||
                      "https://via.placeholder.com/300x200?text=No+Image"
                    }
                    className="w-100 h-100 object-fit-cover"
                    style={{
                      borderTopLeftRadius: "0.375rem",
                      borderTopRightRadius: "0.375rem",
                    }}
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/300x200?text=No+Image";
                    }}
                  />
                </div>

                <div className="card-body text-center pt-3">
                  <h5 className="card-title fw-semibold">
                    {place.properties.name}
                  </h5>
                  <p className="card-text text-muted small">
                    Popular local spot: {place.properties.name}
                  </p>

                  <span className="badge bg-primary rounded-pill px-3 py-2 mb-3">
                    Amenity
                  </span>

                  <p className="text-muted small">Saved on</p>
                  <p className="text-muted small">
                    {place.properties.address_line2}
                  </p>

                  <div className="d-flex gap-2 mt-3">
                    <button className="btn btn-outline-primary flex-fill">
                      View
                    </button>
                    <button className="btn btn-outline-primary flex-fill">
                      Directions
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <div className="center-section">
          <img
            src="https://cdn-icons-png.flaticon.com/512/854/854878.png"
            alt="map"
            className="map-icon"
          />
          <h3>No places found nearby</h3>
          <p>Enable location access to discover amazing places near you!</p>
          <button className="enable-btn" onClick={getLocation}>
            Enable Location
          </button>
        </div>
      )}
    </>
  );
};

export default Explore;
