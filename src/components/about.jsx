import React from "react";
import aboutImg from "../images/about.jpg";
import { Link } from "react-router-dom";
import "./about.css";
import "./navbar";
function About(){
    return(
        <div className="about-page">
      <section className="about-section">
        <div className="about-container">
          
          {/* Left Side Image */}
          <div className="about-image">
            <img src={aboutImg} alt="About Travel World" />
          </div>

          {/* Right Side Content */}
          <div className="about-content">
            <p className="about-small">ABOUT US</p>
            <h1>We Make Your Travel More Enjoyable</h1>
            <p className="about-desc">
              Welcome to <strong>Travel World</strong>! We provide the best travel packages, 
              affordable flights, and unforgettable holiday experiences around the globe. 
              Whether you want a relaxing beach vacation or an exciting mountain adventure, 
              we plan everything for you.
            </p>
            <div className="about-features">
              <p>✔ Affordable Tour Packages</p>
              <p>✔ Trusted & Safe Travel Guides</p>
              <p>✔ 24/7 Customer Support</p>
            </div>

            <Link to="/package" className="about-btn">
              Explore Packages
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}
export default About