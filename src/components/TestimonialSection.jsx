import React from "react";
import "./TestimonialSection.css";

import testimonialImg from "../assets/testimonial.png"; // yaha apni screenshot image ka path daalna

function TestimonialSection() {
  return (
    <div className="testimonial-section">
      {/* Left Side */}
      <div className="testimonial-left">
        <img src={testimonialImg} alt="Testimonial" className="testimonial-img" />
      </div>

      {/* Right Side */}
      <div className="testimonial-right">
        <p className="testimonial-text">
          “Targeting consultation discover apartments. Indulgence off under folly
          death wrote cause her way spite. Plan upon yet way get cold spot its
          week. Almost do am or limits hearts. Resolve parties but why she
          shewing. She sang know now always remembering to the point.”
        </p>
        <h4 className="testimonial-name">Kevin Martin</h4>
        <p className="testimonial-role">Senior Consultant</p>
      </div>
    </div>
  );
}

export default TestimonialSection;
