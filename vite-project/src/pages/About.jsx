// src/pages/About.js
import React from 'react';

const About = () => {
  return (
    <div className="page-container">
      <div className="container">
        <h1>About SNR Agriculture Project</h1>
        <div className="content-grid">
          <div className="content-text">
            <h2>Our Vision</h2>
            <p>
              We are pioneering the use of Small Nuclear Reactor technology to 
              transform agriculture in Chin State, Myanmar. Our project combines 
              cutting-edge nuclear technology with sustainable agricultural practices 
              to create a brighter future for local communities.
            </p>
            <h3>Project Goals</h3>
            <ul>
              <li>Provide reliable clean energy for agricultural development</li>
              <li>Support local farmers with modern technology</li>
              <li>Create sustainable economic opportunities</li>
              <li>Ensure environmental protection</li>
              <li>Promote food security in the region</li>
            </ul>
          </div>
          <div className="content-image">
            <img 
              src="/images/about-project.jpg" 
              alt="About Our Project"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x400/1e3a8a/ffffff?text=About+Our+Project';
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;