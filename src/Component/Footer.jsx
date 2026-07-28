import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Col 1: Brand Info */}
        <div className="footer-col brand-col">
          <h2 className="footer-logo">The Kirti <span>Bakers</span></h2>
          <p>We craft delicious, premium quality cakes and pastries using pure ingredients to make your special moments unforgettable.</p>
        </div>

        {/* Col 2: Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/cakes">Our Cakes</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Col 3: Contact Info */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <p><i className="fa-solid fa-location-dot"></i> Paharganj Second Krishi Mandi, Mandor Road Jodhpur</p>
          <p><i className="fa-solid fa-phone"></i> +91 9529054300</p>
          <p><i className="fa-solid fa-envelope"></i> kirtijain41611@gmail.com</p>
        </div>

        {/* Col 4: Social Icons with Hover Animations */}
        <div className="footer-col">
          <h3>Follow Us</h3>
          <p>Stay updated with our daily fresh bakes!</p>
          <div className="social-icons">
            <a href="https://www.instagram.com/shree_arihant_bakers" target="_blank" rel="noreferrer" className="icon insta">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://wa.me/+919529054300" target="_blank" rel="noreferrer" className="icon wa">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
            <a href="tel:+919529054300" className="icon call">
              <i className="fa-solid fa-phone"></i>
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Kirti Bakers. Designed with ❤️ for sweet memories.</p>
      </div>
    </footer>
  );
};

export default Footer;