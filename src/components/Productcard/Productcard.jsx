import React from "react";
import "./Productcard.css";

const Productcard = ({ product, onAddToCart, onQuickView }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-badge">New</div>
        <div className="product-overlay">
          <button className="quick-view-btn" onClick={() => onQuickView(product)}>
            Quick View
          </button>
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <span className="stars">★★★★★</span>
          <span className="reviews">(12)</span>
        </div>
        <div className="product-price">
          <span className="current-price">{product.price}</span>
          {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
        </div>
        <div className="product-actions">
          <button className="add-cart-btn" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
          <button className="wishlist-btn">♥</button>
        </div>
      </div>
    </div>
  );
};

export default Productcard;
