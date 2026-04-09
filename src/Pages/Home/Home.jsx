import React, { useState } from "react";
import Hero from "../../components/Hero/Hero.jsx";
import Productcard from "../../components/Productcard/Productcard.jsx";
import ProductDetail from "../../components/ProductDetail/ProductDetail.jsx";
import { Link } from "react-router-dom";
import "./Home.css";

const featuredProducts = [
  {
    id: 1,
    name: "Premium Charcoal",
    price: "KES 1500",
    oldPrice: "KES 1800",
    image: "/images/bag.jpg",
  },
  {
    id: 2,
    name: "Dry Firewood",
    price: "KES 800",
    oldPrice: "KES 1000",
    image: "/images/800.jpg",
  },
  {
    id: 3,
    name: "Bagged Charcoal 5kg",
    price: "KES 400",
    oldPrice: "KES 800",
    image: "/images/charcoa 2.jpg",
  },
];

const Home = ({ addToCart }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openQuickView = (product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="home">
      <Hero />

      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <Link to="/shop" className="view-all-btn">View All →</Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <Productcard 
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                onQuickView={openQuickView}
              />
            ))}
          </div>
        </div>
      </section>

     

      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
};

export default Home;
