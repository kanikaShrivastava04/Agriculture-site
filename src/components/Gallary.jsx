import React from "react";
import "./Gallary.css";

//importing images 
import cucumber from "../assets/cucumber.png";
import sunflower from "../assets/sunflower.png"
import cow from "../assets/cow.png";

function Gallary(){
    return (
        <section className="gallary-section">
            {/* Heading */}
            <div className="gallary-header"> 
                <p className="gallary-heading">AWESOME GALLERY</p> 
                <h2>Gallery Of Our Products</h2>
                <div className="underline"></div>
            </div> 

            {/*Images */} 
            <div className="gallary-container">
                <div className="gallary-item">
                    <img src= {cucumber} alt="Cucumber" />
                </div> 
                 <div className="gallary-item">
                    <img src= {sunflower} alt="Sunflower" />
                </div> 

                 <div className="gallary-item">
                    <img src= {cow} alt="Cow" />
                </div> 
            </div>
        </section>
    );
} 
export default Gallary;