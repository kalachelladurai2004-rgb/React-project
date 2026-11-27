import React from "react";
import { Link } from "react-router-dom";
import "./package.css";
import "./navbar";
function Package(){
    return(
        <div className="package-page">
      <div className="pkg-header">
        <p className="pkg-small">TOUR PACKAGES</p>
        <h1>Choose Your Best Travel Plan</h1>
      </div>

      <div className="pkg-grid">
        
        {/* Package 1: Basic */}
        <div className="pkg-card">
          <h3>Basic Plan</h3>
          <h2 className="pkg-price">$499 <span>/ person</span></h2>
          <p className="pkg-sub">Best for solo & budget travelers</p>
          <ul className="pkg-list">
            <li>✔ 3 Days / 2 Nights Stay</li>
            <li>✔ 3-Star Hotel Accommodation</li>
            <li>✔ Daily Breakfast Included</li>
            <li>✔ Local Sightseeing Tour</li>
            <li>✖ Flight Tickets Not Included</li>
          </ul>
          <Link to="/booking" className="pkg-btn">Book Package</Link>
        </div>
        {/* Package 2: Standard (Popular) */}
        <div className="pkg-card popular">
          <span className="badge">MOST POPULAR</span>
          <h3>Standard Plan</h3>
          <h2 className="pkg-price">$999 <span>/ person</span></h2>
          <p className="pkg-sub">Perfect for couples & small families</p>
          <ul className="pkg-list">
            <li>✔ 5 Days / 4 Nights Stay</li>
            <li>✔ 4-Star Luxury Resort</li>
            <li>✔ Breakfast & Dinner Included</li>
            <li>✔ Airport Pickup & Drop</li>
            <li>✔ Personal Tour Guide</li>
          </ul>
          <Link to="/booking" className="pkg-btn popular-btn">Book Package</Link>
        </div>

        {/* Package 3: Premium */}
        <div className="pkg-card">
          <h3>Premium Plan</h3>
          <h2 className="pkg-price">$1,799 <span>/ person</span></h2>
          <p className="pkg-sub">All-inclusive VIP holiday experience</p>
          <ul className="pkg-list">
            <li>✔ 7 Days / 6 Nights Stay</li>
            <li>✔ 5-Star Beachfront Villa</li>
            <li>✔ All Meals & Drinks Included</li>
            <li>✔ Round-Trip Flight Tickets</li>
            <li>✔ Private Cab & Adventure Sports</li>
          </ul>
          <Link to="/booking" className="pkg-btn">Book Package</Link>
        </div>

      </div>
    </div>
  );
}
export default Package;