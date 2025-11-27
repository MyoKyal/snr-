import React from 'react';

const DataCenter = () => {
  return (
    <div className="page-container">
      <div className="container">
        <h1>Data Center</h1>
        <div className="content-grid">
          <div className="content-image">
            <img 
              src="/images/data-center.jpg" 
              alt="Data Center"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x400/1e3a8a/ffffff?text=Data+Center';
              }}
            />
          </div>
          <div className="content-text">
            <h2>Agricultural Data Analytics Center</h2>
            <p>
              Our state-of-the-art data center powered by the SNR processes 
              agricultural data to optimize farming practices, predict yields, 
              and support decision-making for local farmers.
            </p>
            <h3>Features:</h3>
            <ul>
              <li>Real-time crop monitoring data analysis</li>
              <li>Weather pattern prediction</li>
              <li>Soil quality assessment</li>
              <li>Market trend analysis</li>
              <li>Farmer education portal</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataCenter;