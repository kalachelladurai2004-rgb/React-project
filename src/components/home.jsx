import React from "react";
import { Link } from "react-router-dom";
import sea from "../images/pic.jpg";
import "./home.css";
import "./navbar";
function Home(){
    return(
    
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <img src={sea} alt="Beautiful tropical beach" className="hero-image"/>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="hero-small">WELCOME TO TRAVEL WORLD</p>
          <h1>Explore The World</h1>
          <p>
            Discover beautiful destinations and create
            unforgettable memories with us.
          </p>
          <Link to="/destination" className="hero-btn">
            Explore Now
          </Link>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <p className="section-label">DISCOVER MORE</p>
        <h2>Your Journey Begins Here</h2>
        <p>
          Travel World helps you explore amazing places,
          plan wonderful holidays and enjoy memorable
          experiences around the world.
        </p>
      </section>

      {/* Popular Destinations */}
      <section className="destination-section">
        <p className="section-label">EXPLORE PLACES</p>
        <h2>Popular Destinations</h2>

        <div className="destination-cards">
          <div className="destination-card">
            <span>🏝️</span>
            <h3>Maldives</h3>
            <p>Beautiful beaches and crystal-clear water.</p>
          </div>

          <div className="destination-card">
            <span>🏔️</span>
            <h3>Switzerland</h3>
            <p>Enjoy mountains and beautiful landscapes.</p>
          </div>

          <div className="destination-card">
            <span>🗼</span>
            <h3>Paris</h3>
            <p>Explore the city of love and culture.</p>
          </div>
        </div>

        <Link to="/destination" className="section-btn">
          View All Destinations
        </Link>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <p className="section-label">WHY TRAVEL WITH US</p>
        <h2>Why Choose Travel World?</h2>

        <div className="why-cards">
          <div className="why-card">
            <span>✈️</span>
            <h3>Easy Booking</h3>
            <p>Plan and book your trips easily.</p>
          </div>

          <div className="why-card">
            <span>🌍</span>
            <h3>Best Destinations</h3>
            <p>Discover wonderful places worldwide.</p>
          </div>

          <div className="why-card">
            <span>💰</span>
            <h3>Affordable Packages</h3>
            <p>Enjoy memorable trips at great prices.</p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="home-cta">
        <h2>Ready for Your Next Adventure?</h2>
        <p>Let's plan your dream vacation together.</p>
        <Link to="/booking" className="hero-btn">
          Book Your Trip
        </Link>
      </section>

    </div>
  );
}

export default Home
