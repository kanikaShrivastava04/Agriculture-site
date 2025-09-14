import React from "react"; 
import "./Topbar.css";
import {FaFacebookF , FaTwitter , FaYoutube , FaInstagram} from "react-icons/fa";

function Topbar(){
    return (
        <div className = "topbar">
           <div className="topbar-inner">
             <div className="topbar-left">
                <p>That's right, we only sell 100% organic</p> 
                 <span>California , TX 70240</span> 
                <span>+4733378901</span>
             </div> 
            
               
            
           <div className="top-right">
                <a href="#"> <FaFacebookF /></a>
               <a href="#"> <FaInstagram /></a>
               <a href="#"> <FaTwitter /></a>
               <a href="#">< FaYoutube /></a>
               </div>
            </div>
           </div>
        
    );
} 
export default Topbar;