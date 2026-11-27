import React from "react";
import { Link } from "react-router-dom";
import parisImg from "../images/paris.jpg";
import maldivesImg from "../images/maldives.jpg";
import baliImg from "../images/temple.jpg";
import "./destination.css";
import "./navbar";
function Destination(){
    return (
    <div className="destination-page">
      <div className="dest-header">
        <p className="dest-small">TOP DESTINATIONS</p>
        <h1>Explore Popular Places</h1>
      </div>

      <div className="dest-grid">
        
        {/* Card 1: Paris */}
        <div className="dest-card">
          <div className="dest-img-box">
            <img src={parisImg} alt="Paris" />
            <span className="dest-price">$1,200</span>
          </div>
          <div className="dest-info">
            <p className="dest-days">5 Days / 4 Nights</p>
            <h3>Paris, France</h3>
            <p className="dest-desc">
              Experience the city of love, Eiffel Tower, and world-famous art museums.
            </p>
            <Link to="/booking" className="dest-btn">Book Now</Link>
          </div>
        </div>

        {/* Card 2: Maldives */}
        <div className="dest-card">
          <div className="dest-img-box">
            <img src={maldivesImg} alt="Maldives" />
            <span className="dest-price">$1,500</span>
          </div>
          <div className="dest-info">
            <p className="dest-days">4 Days / 3 Nights</p>
            <h3>Maldives</h3>
            <p className="dest-desc">
              Relax in luxury water villas surrounded by crystal-clear turquoise waters.
            </p>
            <Link to="/booking" className="dest-btn">Book Now</Link>
          </div>
        </div>

        {/* Card 3: Bali */}
        <div className="dest-card">
          <div className="dest-img-box">
            <img src={baliImg} alt="Bali" />
            <span className="dest-price">$950</span>
          </div>
          <div className="dest-info">
            <p className="dest-days">6 Days / 5 Nights</p>
            <h3>Bali, Indonesia</h3>
            <p className="dest-desc">
              Explore tropical beaches, ancient temples, and lush green rice terraces.
            </p>
            <Link to="/booking" className="dest-btn">Book Now</Link>
          </div>
        </div>

      </div>
    </div>
  );
}
export default Destination;

    