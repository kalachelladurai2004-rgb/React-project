import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./components/home";
import About from "./components/about";
import Destination from "./components/destination";
import Package from "./components/package";
import Gallery from "./components/gallery";
import Booking from "./components/booking";
import Contact from "./components/contact";
import Login from "./components/login";
import Register from "./components/register";
function App(){
  return(
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/booking" element={<Booking/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/destination" element={<Destination/>}/>
      <Route path="/gallery" element={<Gallery/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/package" element={<Package/>}/>
      <Route path="/register" element={<Register/>}/>
      
    </Routes>
    
    </BrowserRouter>
    
  )
}
export default App;