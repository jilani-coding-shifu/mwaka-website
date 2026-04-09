import React from 'react';
import './ProductDetail.css'; // Create CSS later

const ProductDetail = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="product-detail">
          <img src={product.image} alt={product.name} className="detail-image" />
          <div className="detail-info">
            <h2>{product.name}</h2>
            <div className="detail-rating">
              <span>★★★★★</span> (12 reviews)
            </div>
            <div className="detail-price">{product.price}</div>
            <p className="detail-description">
              High quality {product.name.toLowerCase()}. Perfect for all your fuel needs.
              Fast delivery available.
            </p>
            <div className="detail-actions">
              <button className="detail-cart-btn" onClick={() => onAddToCart(product)}>
                Add to Cart
              </button>
              <button className="buy-now-btn" onClick={() => alert('Buy Now clicked! Redirecting to checkout...')}>
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

