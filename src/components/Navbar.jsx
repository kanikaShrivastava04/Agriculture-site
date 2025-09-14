import React,{useState} from "react"; 
import {FaHeart , FaShoppingCart} from "react-icons/fa";
import "./Navbar.css";

function Navbar(){ 
    const[liked , setLiked] = useState(false);
    const [cartCount , setCartCount] = useState(0);

    const handleLike = () => {
        setLiked(!liked);
    };

    const handleAddToCart = () => {
        setCartCount(cartCount +1);
    };
    return (
        <nav className="navbar">
            <div className="logo">
               🌿 <span>AGRUL</span>
            </div> 

            <ul className="nav-links">
            <li><a href="#">HOME</a></li>
            <li><a href="#">PAGES</a></li>
            <li><a href="#">PROJECTS</a></li>
            <li><a href="#">SERVICES</a></li>
            <li><a href="#">BLOG</a></li>
             <li><a href="#">SHOP</a></li>
             </ul>

             <div className="nav-buttons">
                <button className="like-btn" onClick={handleLike}><FaHeart color={liked ? "red" : "white"}/></button>   


                <div className="cart-wrapper">
                     {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                <button className="cart-btn" onClick={handleAddToCart}>< FaShoppingCart/></button> 
                

                </div>
             </div>


        </nav>
    );
}
export default Navbar;