import React, { useState } from "react";
import Productcard from "../../components/Productcard/Productcard.jsx";
import ProductDetail from "../../components/ProductDetail/ProductDetail.jsx";
import "./Shop.css";

const products = [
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
  {
    id: 4,
    name: "Firewood Bundle",
    price: "KES 300",
    oldPrice: "KES 500",
    image: "/images/300.jpg",
  },
];

const Shop = ({ addToCart }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categoryMap = {
    charcoal: ["premium charcoal", "bagged charcoal 5kg"],
    firewood: ["dry firewood", "firewood bundle"],
  };

  const filteredProducts = products.filter((product) => {
    const name = product.name.toLowerCase();
    const matchesSearch = name.includes(searchTerm.toLowerCase());

    if (activeCategory === "all") {
      return matchesSearch;
    }

    const categoryNames = categoryMap[activeCategory] || [];
    return matchesSearch && categoryNames.includes(name);
  });

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>Shop Our Products</h1>
        <div className="shop-controls">
          <input 
            type="text" 
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select className="sort-select">
            <option>Sort by: Featured</option>
            <option>Price Low to High</option>
            <option>Price High to Low</option>
          </select>
        </div>
      </div>

      {/* Shop by Category Section */}
      <section className="shop-categories">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          <div className="category-card">
            <div className="category-image">
              <img src="/images/bag.jpg" alt="Charcoal Bags" />
              <div className="category-overlay">
                <h3>Charcoal Bags</h3>
                <p>Premium quality charcoal in convenient bags</p>
                <button
                  className={`category-btn ${activeCategory === "charcoal" ? "active" : ""}`}
                  onClick={() => {
                    setActiveCategory("charcoal");
                    setSearchTerm("");
                    document.querySelector(".products-grid")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Shop Charcoal
                </button>
              </div>
            </div>
          </div>

          <div className="category-card">
            <div className="category-image">
              <img src="/images/800.jpg" alt="Dry Firewood" />
              <div className="category-overlay">
                <h3>Dry Firewood</h3>
                <p>Seasoned hardwood for perfect burning</p>
                <button
                  className={`category-btn ${activeCategory === "firewood" ? "active" : ""}`}
                  onClick={() => {
                    setActiveCategory("firewood");
                    setSearchTerm("");
                    document.querySelector(".products-grid")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Shop Firewood
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <Productcard 
            key={product.id}
            product={product}
            onAddToCart={addToCart}
            onQuickView={setSelectedProduct}
          />
        ))}
      </div>
      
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

export default Shop;
