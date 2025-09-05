import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content animate-fade-in">
          <div className="footer-section">
            <h3>Kevin Ketong Gao</h3>
            <p>Computer Science Student & Developer</p>
          </div>
          
          <div className="footer-section">
            <p>&copy; {currentYear} Kevin Ketong Gao. All rights reserved.</p>
            <p>Built with React & CSS Animations</p>
          </div>
          
          <div className="footer-section">
            <p>Atlanta, GA • kgao67@gatech.edu</p>
            <p>Available for internships and opportunities</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
