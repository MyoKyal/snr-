// src/pages/Contact.js
import React from 'react';

const Contact = () => {
  return (
    <div className="page-container">
      <div className="container">
        <h1>Contact Us</h1>
        <div className="content-grid">
          <div className="content-text">
            <h2>Get in Touch</h2>
            <p>
              We'd love to hear from you about our SNR Agriculture project in 
              Chin State. Reach out to us for more information or collaboration 
              opportunities.
            </p>
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>📧 Email: info@snragriculture.mm</p>
              <p>📞 Phone: +95 XXX XXX XXX</p>
              <p>📍 Address: Chin State, Near Kalay City, Myanmar</p>
            </div>
          </div>
          <div className="content-image">
            <img 
              src="/images/contact.jpg" 
              alt="Contact Us"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x400/1e3a8a/ffffff?text=Contact+Us';
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;