import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./Pages/Home/Home.jsx";
import About from "./components/About/About.jsx";
import Shop from "./Pages/Shop/Shop.jsx";
import Contact from "./Pages/Contact/Contact.jsx";
import Checkout from "./Pages/Checkout/Checkout.jsx";
import Cart from "./components/Cart/Cart.jsx";
import Footer from "./components/Footer/Footer.jsx";


function App() {
  const location = useLocation();
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    // Load cart from localStorage on mount
    const saved = localStorage.getItem('mwaka-cart');
    if (saved) {
      setCartItems(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    // Save cart to localStorage whenever it changes
    localStorage.setItem('mwaka-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    const existing = cartItems.find(item => item.id === product.id);
    if (existing) {
      setCartItems(cartItems.map(item => 
        item.id === product.id 
          ? {...item, quantity: item.quantity + 1}
          : item
      ));
    } else {
      setCartItems([...cartItems, {...product, quantity: 1}]);
    }
  };

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data.type === 'close-cart') {
        setCartOpen(false);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="app-wrapper">
      <Navbar onCartToggle={() => setCartOpen(open => !open)} cartItems={cartItems} />
      <main className="main-content">
        <Routes>
          <Route path="*" element={<Home />} />
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop" element={<Shop addToCart={addToCart} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/checkout" element={<Checkout cartItems={cartItems} setCartItems={setCartItems} />} />
        </Routes>
      </main>
      <Cart isOpen={cartOpen} cartItems={cartItems} setCartItems={setCartItems} />
      <Footer />
    </div>
  );
}

export default App;
