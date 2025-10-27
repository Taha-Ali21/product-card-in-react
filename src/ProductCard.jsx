import React, { useState } from "react";
import "./ProductCard.css";
import headphones from "./assets/headphones.jpg";


const ProductCard = () => {
  const [isSoldOut, setIsSoldOut] = useState(false);

  const handleBuy = () => {
    setIsSoldOut(true);
  };

  return (
    <div className={`product-card ${isSoldOut ? "sold-out" : ""}`}>
      <div className="product-image">
        <img
          img src={headphones}
          alt="Wireless Headphones"
        />
      </div>
      <div className="product-info">
        <h2>Wireless Headphones Pro</h2>
        <p>Noise cancellation, 30-hour battery, high-fidelity sound.</p>
        <div className="price-section">
          <span className="current-price">99.99 €</span>
          <span className="old-price">149.99 €</span>
          <span className="discount-tag">SALE</span>
        </div>
        <button onClick={handleBuy} disabled={isSoldOut}>
          {isSoldOut ? "Sold Out" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
