import React from "react";
import "./Banner.css"; 
import agriImage from "../assets/agriImage.png";

function Banner() {
    return (
        <div className="banner">
            <img src={agriImage} alt="Banner" />
        </div>
    )
}
export default Banner;