import React from "react";
import "./Achievements.css";

function Achievements() {
  return (
    <section className="achievements-section">
      {/* Left Side Text */}
      <div className="achievements-left">
        <p className="achievements-small">ACHIEVEMENTS</p>
        <h2>Delivering value <br /> since 1956</h2>
      </div>

      {/* Stats */}
      <div className="achievements-right">
        <div className="achievement-item">
          <h3>250M</h3>
          <p>Growth Tons of Harvest</p>
        </div>
        <div className="achievement-item">
          <h3>98%</h3>
          <p>Happy clients</p>
        </div>
        <div className="achievement-item">
          <h3>688K</h3>
          <p>Sales of our Products</p>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
