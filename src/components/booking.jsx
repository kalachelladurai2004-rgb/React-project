import React from "react";
import "./booking.css";
import "./navbar";
function Booking(){
    const handleBook = (e) => {
    e.preventDefault();
    alert("🎉 Your Trip is Booked Successfully!");
  };

  return (
    <div className="booking-page">
      <form className="book-box" onSubmit={handleBook}>
        <h2>Book Your Trip</h2>

        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <input type="tel" placeholder="Phone Number" required />

        <select>
          <option>Paris, France</option>
          <option>Maldives</option>
          <option>Bali, Indonesia</option>
          <option>Manali, India</option>
          </select>

        <input type="date" required />
        <input type="number" placeholder="Number of Guests" min="1" required />

        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
}
export default Booking;