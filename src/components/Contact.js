import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import './contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <Navbar />

      <div className="contact-content">
        <h1>Contact Us</h1>
        <p>If you have any questions or inquiries, please feel free to reach out to us:</p>
        <ul>
          <li>Phone: +91 1234567890</li>
          <li>Email: info@flipamazon.com</li>
        </ul>
      </div>
      <Footer className="foote"/>

    </div>
  );
};

export default Contact;
