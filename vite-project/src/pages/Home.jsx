import React from 'react';
import ImageSlider from '../components/ImageSlider';
import LocationMap from '../components/LocationMap';

const Home = () => {
  return (
    <div className="page-container">
      {/* Image Slider Section */}
      <section className="slider-section">
        <ImageSlider />
      </section>

      {/* SNR Information Section */}
      <section className="info-section">
        <div className="container">
          <h1>Small Nuclear Reactor for Agriculture</h1>
          <div className="info-grid">
            <div className="info-card">
              <h3>What is SNR?</h3>
              <p>
                Small Nuclear Reactors (SNRs) are advanced, compact nuclear power plants 
                designed to provide clean, reliable energy for specialized applications. 
                Our SNR in Chin State will power agricultural innovations and support 
                sustainable farming practices.
              </p>
            </div>
            <div className="info-card">
              <h3>Benefits for Agriculture</h3>
              <ul>
                <li>Reliable power for irrigation systems</li>
                <li>Energy for food processing facilities</li>
                <li>Power for agricultural research centers</li>
                <li>Support for cold storage facilities</li>
                <li>Clean energy for sustainable farming</li>
              </ul>
            </div>
            <div className="info-card">
              <h3>Our Mission</h3>
              <p>
                To revolutionize agriculture in Chin State through clean nuclear energy, 
                enhancing food security, supporting local farmers, and promoting 
                sustainable development in the region.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Map Section */}
      <section className="map-section">
        <LocationMap />
      </section>
    </div>
  );
};

export default Home;