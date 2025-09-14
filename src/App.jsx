import React from "react" ;
import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Banner from "./components/banner"; 
import InfoSection from "./components/InfoSection"; 
import ProductSection from "./components/ProductSection"; 
import FreshProducts from "./components/FreshProducts"; 
import FarmerSection from "./components/FarmerSection";  
import TestimonialSection from "./components/TestimonialSection"; 
import Gallary from "./components/Gallary";
import Achievements from "./components/Achievements"; 
import Contact from "./components/Contact";
import BlogSection from "./components/BlogSection"; 
import Footer from "./components/Footer";
function App() {
 return (
    <>
      <Topbar/> 
      
      <Navbar/> 

      <Banner/> 

      <InfoSection/> 

       <ProductSection/> 

       <FreshProducts/>  

         <FarmerSection />  
         
         <TestimonialSection /> 

         <Gallary/> 

         <Achievements/> 

          <Contact />  

           <BlogSection />  

             <Footer />


    </>
  );
}

export default App
