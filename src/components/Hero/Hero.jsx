import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Content */}
      <div className="hero-content">
        <h1>
          Ignite Your Passion <br /> with Premium Fuel
        </h1>

        <p>
          Experience the warmth of Kenya's finest charcoal and firewood. 
          Perfect for BBQs, cooking, and creating unforgettable moments. 
          Quality you can trust, delivered to your door.
        </p>

        <div className="hero-buttons">
          <Link to="/shop" className="btn primary">
            Shop Now
          </Link>

          <Link to="/contact" className="btn secondary">
            Contact Us
          </Link>
        </div>
      </div>

    </section>
  );
};

export default Hero;