import React , {useState} from "react"; 
import "./FarmerSection.css";

import farmerSectionImg from "../assets/FarmerSection.png";

function FarmerSection() {
    const [activeIndex , setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index); 
    }; 

    const faq = [
        {
question: "What do you add to the soil before you plant a crop?",

 answer:"Bennings appetite disposed me an at subjects an. To no indulgence diminution so discovered mr apartments. Are off under folly death wrote cause her way spite. Plan upon yet way get cold spot its week."
        },
        
{
      question: "Do you use herbicides?",
      answer:
        "We use eco-friendly methods to control weeds instead of harmful herbicides."
    },
    {
      question: "Where does the water come from that you use on your crops?",
      answer:
        "Our water comes from natural rainfall and sustainable irrigation systems."
    }
    ];
    return (
    <div className="farmer-section">
      {/* Left Side */}
      <div className="farmer-left">
        <img src={farmerSectionImg} alt="Farmer Section" />
      </div>

      {/* Right Side */}
      <div className="farmer-right">
        <p className="small-heading">GET TO KNOW US</p>
        <h2>Agriculture matters to the future of development</h2>

        <div className="accordion">
          {faq.map((faq, index) => (
            <div
              key={index}
              className={`accordion-item ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => toggleAccordion(index)}
            >
              <div className="accordion-question">{faq.question}</div>
              {activeIndex === index && (
                <div className="accordion-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FarmerSection;
