import React from "react";
import "./FreshProducts.css";

import blueberry from "../assets/blueberries.png";
import strawberry from "../assets/strawberry.png";
import cabbage from "../assets/cabbage.png";
import eggplant from "../assets/eggplant.png";
import orange from "../assets/orange.png";
import apple from "../assets/apples.png";


function FreshProduct(){
    const products = [
{name:"Blueberry", image: blueberry }, 
 { name: "Strawberry", image: strawberry },
    { name: "Cabbage", image: cabbage },
    { name: "Eggplant", image: eggplant },
    { name: "Orange", image: orange },
    { name: "Apples", image: apple },
    ];

    return (
    <div className="fresh-products-section">
      <h2>
        Healthy Life With <br />
        <span>Fresh Products</span>
      </h2>

      <div className="products-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FreshProduct;