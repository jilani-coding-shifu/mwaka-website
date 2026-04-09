import React from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = ({ isOpen, cartItems, setCartItems }) => {
  const navigate = useNavigate();

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(cartItems.map(item => 
      item.id === id ? {...item, quantity} : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((total, item) => {
    const price = parseInt(item.price.replace('KES ', ''));
    return total + (price * item.quantity);
  }, 0);

  const increment = (id) => updateQuantity(id, cartItems.find(item => item.id === id).quantity + 1);
  const decrement = (id) => updateQuantity(id, cartItems.find(item => item.id === id).quantity - 1);

  return (
    <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <span className="cart-item-count">{cartItems.length} items</span>
        <button className="close-cart" onClick={() => {
          if (window.parent && window.parent.postMessage) {
            window.parent.postMessage({ type: 'close-cart' }, '*');
          }
        }}>&times;</button>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add items from the shop to get started</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => {
              const price = parseInt(item.price.replace('KES ', ''));
              const subtotal = price * item.quantity;
              return (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p className="item-price">KES {price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button onClick={() => decrement(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increment(item.id)}>+</button>
                  </div>
                  <div className="cart-item-subtotal">KES {subtotal}</div>
                  <button className="remove-item" onClick={() => removeItem(item.id)}>
                    ✕
                  </button>
                </div>
              );
            })}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>KES {totalPrice}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span className="free">FREE</span>
            </div>
            <div className="summary-total">
              <span>Total:</span>
              <span>KES {totalPrice}</span>
            </div>
            <button className="checkout-btn" onClick={() => navigate('/checkout')}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
