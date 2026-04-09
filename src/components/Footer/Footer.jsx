import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <h3>🔥 Mwaka Fuels</h3>
            <p>Your trusted source for premium charcoal and firewood in Kenya.</p>
          </div>
          <div className="footer-social">
            <p>Follow us for fuel tips & specials</p>
            <div className="social-links">
              <a href="https://facebook.com/mwakafuels" className="social-link" title="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://instagram.com/mwakafuels" className="social-link" title="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://wa.me/254726755367" className="social-link" title="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">🏠 Home</a></li>
            <li><a href="/shop">🛒 Shop</a></li>
            <li><a href="/about">📖 About Us</a></li>
            <li><a href="/contact">📞 Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Our Products</h4>
          <ul>
            <li><a href="/shop">Premium Charcoal</a></li>
            <li><a href="/shop">Dry Firewood</a></li>
            <li><a href="/shop">Bagged Charcoal 5kg</a></li>
            <li><a href="/shop">Firewood Bundles</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact & Support</h4>
          <div className="contact-info">
            <p>📱 Phone: +254 726755367</p>
            <p>✉️ Email: info@mwakafuels.co.ke</p>
            <p>📍 Kilifi, Kenya</p>
            <p>🕒 Mon-Sat: 7AM-6PM</p>
          </div>
        </div>
      </div>

      <div className="footer-features">
        <div className="feature-item">
          <span className="feature-icon">🚚</span>
          <span>Free Delivery</span>
        </div>
        <div className="feature-item">
          <span className="feature-icon">⭐</span>
          <span>Premium Quality</span>
        </div>
        <div className="feature-item">
          <span className="feature-icon">🔥</span>
          <span>Hot Burning</span>
        </div>
        <div className="feature-item">
          <span className="feature-icon">💚</span>
          <span>Eco-Friendly</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; 2024 Mwaka Fuels. All rights reserved. | Made with ❤️ in Kenya</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
