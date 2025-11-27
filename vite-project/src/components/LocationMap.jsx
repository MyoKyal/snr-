import React from 'react';

const LocationMap = () => {
  return (
    <div className="map-container">
      <h2>Our Location - Chin State, Myanmar</h2>
      <div className="map-wrapper">
        {/* You can replace this with an actual interactive map */}
        <img 
          src="/images/chin-state-map.jpg" 
          alt="Chin State Map Location"
          className="map-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/800x400/1e3a8a/ffffff?text=Chin+State+Map+Near+Kalay+City+River';
          }}
        />
        <div className="location-info">
          <h3>Strategic Location</h3>
          <ul>
            <li>📍 Chin State, Myanmar</li>
            <li>🏙️ Near Kalay City</li>
            <li>🌊 Close to River for cooling water</li>
            <li>🌾 Serving agricultural communities</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;