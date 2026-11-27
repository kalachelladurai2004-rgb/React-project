import React from "react";
import {NavLink } from "react-router-dom";
function Navbar(){
    return(
        <nav className="navbar">
        <h2 className="logo">Travel World</h2>
        <div className="nav-links">
            <NavLink to= "/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/destination">Destination</NavLink>
            <NavLink to="/package">Package</NavLink>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/booking">Booking</NavLink>
            <NavLink to="/contact">Contact</NavLink>
        </div>
        <div className="nav-buttons">
            <NavLink to="/login" className="login-btn">Login</NavLink>
            <NavLink to= "/register" className="signup-btn">Sign up</NavLink>
        </div>
    </nav>

    )
    
}
export default Navbar;