import React from "react";  
import "./InfoSection.css";
import leftImg from "../assets/farm.png";
import tomatoIcon from "../assets/tomato.png";
import treeIcon from "../assets/tree.png";  
 

function InfoSection(){
    return (
        <div className="info-section">
        {/*Left Image  */}
        <div className="info-left">
            <img src= {leftImg} alt="Agriculture" className="farm" />
        </div> 

{/*Center Content */}
<div className="info-center">
    <h2>Agriculture For Future Development</h2>
    <p>
        There are many variations of passages of ipsum available but the
          majority have suffered alteration in some form by injected humor or
          random word which don’t look even. Comparison new ham melancholy son
          themselves.
    </p> 

    <ul>
        <li>Organic food contains more vitamins</li>
        <li>Eat organic because supply meets demand</li>
        <li>Organic food is never irradiated</li>
    </ul>
</div>

 {/* Right Cards */}
 <div className="info-right">
<div className="card green">
<img src={tomatoIcon} alt="Natural Farming" />
<h3>Natural Farming</h3>
<p>Resolve parties but trying she shewing of moment.</p>
</div>

<div className="card yellow"> 
    <img src={treeIcon} alt="Quality Products" />
    <h3>Quality Products</h3>
    <p>Always parties but trying she shewing of moment.</p>
</div>
 </div>


        </div>
    );
} 
export default InfoSection;