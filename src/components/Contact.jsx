import React from "react";
import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaPaperPlane ,FaMapMarkerAlt } from "react-icons/fa";


function Contact() {
  return (
    <section className="contact-section">
        <div className="contact-container">
            {/*Left Form */} 
            <div className="contact-form">
                <h4 className="small-heading">HAVE QUESTION</h4>
                <h2>Send us a Message</h2> 

                <form>
                    <input type="text" placeholder="Name" className="full-width" /> 

                    <div className="half-row">
                        <input type="email" placeholder="Email" /> 
                        <input type="text" placeholder="Phone" />
                    </div> 

                    <textarea placeholder="Tell Us About Project*" className="full-width"></textarea> 
                    <button type="submit" className="btn-submit"> 
                  < FaPaperPlane/> Get In Touch</button>
               </form>
            </div>
        

        {/*Right Contact Info */} 
        <div className="contact-info">
            <p className="intro-text"> 
            Plan upon yet way get cold spot its week. Almost do am or limits hearts. 
            Resolve parties but why she shewing.
            </p> 

            <div className="info-item">
                <FaPhoneAlt className="icon phone"/>
                <div>
                    <h4>Hotline</h4>
                    <p>+47 333 78901</p>
                </div>
            </div> 

            <div className="info-item">
                <FaMapMarkerAlt className="icon location"/>
                <div>
                    <h4>Our Location</h4>
                    <p>55 Main Street, The Grand Avenue 2nd Block, New York City</p>
                </div>
            </div> 
             <div className="info-item">
            <FaEnvelope className="icon email" />
            <div>
              <h4>Official Email</h4>
              <p>info@agrul.com</p>
            </div>
          </div>
        </div> 
        </div> 
    </section>
  );
}
export default Contact;