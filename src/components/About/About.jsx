import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about">

      {/* HERO SECTION */}
      <section className="about-hero">
        <h1>Fueling Kenya's Homes & Businesses</h1>
        <p>Where Quality Meets Sustainability</p>
      </section>

      {/* STORY SECTION */}
      <section className="about-section">
        <div className="about-text">
          <h2>Our Burning Passion</h2>
          <p>
            At Mwaka Fuels, we don't just sell charcoal and firewood – we ignite dreams
            and create unforgettable moments. Rooted in Kenya's proud tradition of exceptional
            craftsmanship, we've become the trusted spark that transforms everyday meals into
            legendary feasts and ordinary gatherings into cherished memories that last forever.
          </p>
          <p>
            Picture this: the mesmerizing golden glow of a sunset BBQ where laughter bounces
            off crackling embers, the irresistible aroma of perfectly grilled meats fills the air
            like a symphony, and the comforting warmth draws loved ones closer together under
            starlit skies. This isn't just fuel – this is the magic we infuse into every
            meticulously sourced bag of our premium charcoal and every expertly seasoned bundle
            of firewood, ensuring your fire burns hotter, longer, and more reliably than ever before.
          </p>
          <p>
            <strong>But our passion doesn't stop at home hearths – we power life's grandest celebrations!</strong>
            Schools rely on us for flawless outdoor events and cooking programs that educate and delight.
            Weddings radiate with the perfect charcoal for unforgettable receptions that sparkle with joy.
            Parties explode with energy around our firewood bonfires that create magical atmospheres.
            Whatever your occasion, Mwaka Fuels delivers uncompromising quality and rock-solid reliability
            to make every moment extraordinary.
          </p>
        </div>

        <div className="about-image">
          <div className="image-grid">
            <div className="image-item">
              <img src="/images/bag.jpg" alt="Premium Charcoal Bag - Mwaka Fuels" />
              <div className="image-overlay">
                <span>Premium Charcoal</span>
              </div>
            </div>
            <div className="image-item">
              <img src="/images/800.jpg" alt="Dry Firewood Bundle - Mwaka Fuels" />
              <div className="image-overlay">
                <span>Dry Firewood</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="about-values">
        <h2>Why Mwaka Fuels Sets the Flame</h2>

        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🔥</div>
            <h3>Premium Quality</h3>
            <p>Meticulously processed charcoal that burns hotter, longer, and cleaner than the rest.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">🚚</div>
            <h3>Lightning Delivery</h3>
            <p>Your fuel arrives when you need it – because great moments can't wait.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">💰</div>
            <h3>Smart Savings</h3>
            <p>Quality that doesn't break the bank. More heat, less cost.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">🎉</div>
            <h3>Event Specialists</h3>
            <p>Trusted by schools, weddings, and parties for reliable fuel that makes every occasion special.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">❤️</div>
            <h3>Customer Obsessed</h3>
            <p>Your satisfaction fuels our fire. We're here for you, every step of the way.</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="about-cta">
        <h2>Ready to Ignite Your Next Adventure?</h2>
        <p>Transform ordinary moments into extraordinary memories with Mwaka Fuels.</p>
        <a href="/shop" className="cta-btn">Fuel Your Fire Today</a>
      </section>

    </div>
  );
};

export default About;