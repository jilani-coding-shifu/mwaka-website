import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ onCartToggle, cartItems }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggle = () => setMenuOpen(prev => !prev);
  const handleClose = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <h2>Mwaka Fuels</h2>
      </div>

      {/* Hamburger */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={handleToggle}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Links */}
      <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <li>
          <Link to="/" onClick={handleClose}>Home</Link>
        </li>

        <li>
          <Link to="/shop" onClick={handleClose}>Shop</Link>
        </li>

        <li>
          <Link to="/about" onClick={handleClose}>About</Link>
        </li>
        <li>
          <Link to="/contact" onClick={handleClose}>Contact</Link>
        </li>

        <li className="cart">
          <div onClick={onCartToggle} style={{cursor: 'pointer', position: 'relative'}}>
            Cart
            <span className="cart-count">{cartItems ? cartItems.length : 0}</span>
          </div>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
