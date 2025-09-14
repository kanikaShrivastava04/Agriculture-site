import React from "react";
import "./ProductSection.css";

// Import images
import vegetables from "../assets/freshvegies.png";
import agriculture from "../assets/masala.png";
import organic from "../assets/rice.png";
import dairy from "../assets/dairy.png";

function ProductsSection() {
  return (
    <div className="products-section">
      {/* Left side text */}
      <div className="products-left">
        <p className="small-heading">WHAT WE DO</p>
        <h2>
          Currently we are <br /> <span>selling organic food</span>
        </h2> 
        </div> 
        <div className="product-right">
        <p className="description">
          Everything melancholy uncommonly but solicitude inhabiting projection
          off. Connection stimulated estimating excellence an to impression.
          Ladies she basket season age her uneasy saw. Discourse unwilling am no
          described.
        </p>
        <button className="discover-btn">Discover More</button>
      </div>
     

      {/* Right side product cards */}
      <div className="products-bottom">
        <div className="product-card">
          <img src={vegetables} alt="Fresh Vegetables" />
          <h3>Fresh Vegetables</h3>
          <p>
            Continue indulged speaking technical out horrible domestic position.
            Seeing rather you.
          </p>
        </div>

        <div className="product-card">
          <img src={agriculture} alt="Agricultural Products" />
          <h3>Agricultural Products</h3>
          <p>
            Continue indulged speaking technical out horrible domestic position.
            Seeing rather you.
          </p>
        </div>

        <div className="product-card">
          <img src={organic} alt="Organic Products" />
          <h3>Organic Products</h3>
          <p>
            Continue indulged speaking technical out horrible domestic position.
            Seeing rather you.
          </p>
        </div>

        <div className="product-card">
          <img src={dairy} alt="Dairy Production" />
          <h3>Dairy Production</h3>
          <p>
            Continue indulged speaking technical out horrible domestic position.
            Seeing rather you.
          </p>
        </div>
      </div>
     </div>
  );
}

export default ProductsSection;
