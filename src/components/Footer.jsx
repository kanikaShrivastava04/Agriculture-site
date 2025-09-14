import React from "react";
import "./Footer.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

import tractorImg from "../assets/tractor.png";
import pumpkinImg from "../assets/pumpkin.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left - Logo + About */}
        <div className="footer-about">
          <h2 className="footer-logo">🌱 AGRUL</h2>
          <p>
            Happen active county. Winding morning ambition shyness evident to
            poor. Because elderly new to the point to main success.
          </p>

          <div className="subscribe">
            <input type="email" placeholder="Enter Your Email" />
            <button>GO</button>
          </div>
        </div>

        {/* Explore Links */}
        <div className="footer-links">
          <h3>Explore</h3>
          <ul>
            <li>About Us</li>
            <li>Meet Our Team</li>
            <li>Services</li>
            <li>News & Media</li>
            <li>Contact Us</li>
            <li>Volunteers</li>
          </ul>
        </div>

        {/* Recent Posts */}
        <div className="footer-posts">
          <h3>Recent Posts</h3>
          <div className="post">
            <img src={tractorImg} alt="post" />
            <div>
              <p className="date">April 14, 2023</p>
              <h4>Announcing if the resolution sentiments</h4>
            </div>
          </div>
          <div className="post">
            <img src={pumpkinImg} alt="post" />
            <div>
              <p className="date">April 14, 2023</p>
              <h4>The Super Soil Organic Farming</h4>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact Info</h3>
          <div className="contact-item">
            <FaMapMarkerAlt className="icon" />
            <p>
              <strong>ADDRESS:</strong>
              <br /> 5919 Trussville Crossings Pkwy, Birmingham
            </p>
          </div>
          <div className="contact-item">
            <FaEnvelope className="icon" />
            <p>
              <strong>EMAIL:</strong>
              <br /> info@validtheme.com
            </p>
          </div>
          <div className="contact-item">
            <FaPhoneAlt className="icon" />
            <p>
              <strong>PHONE:</strong>
              <br /> +123 34598768
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright 2024. All Rights Reserved by validthemes</p>
        <div className="bottom-links">
          <span>Terms</span>
          <span>Privacy</span>
          <span>Support</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
