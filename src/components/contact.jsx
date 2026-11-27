import React from "react";
import "./contact.css";
import "./navbar";
function Contact(){
    function handleSend(event) {
    event.preventDefault(); // பேஜ் ரீஃப்ரெஷ் ஆகாமல் தடுக்கும்
    alert("📩 Message Sent! We will contact you soon."); // பாப்-அப் மெசேஜ்
  }

  return (
    <div className="contact-page">
      <div className="contact-header">
        <p className="contact-small">CONTACT US</p>
        <h1>Get In Touch With Us</h1>
      </div>

      <div className="contact-container">
        
        {/* Left Side: Office Details */}
        <div className="contact-info">
          <h3>Travel World Office</h3>
          <p>Have questions about tour packages or bookings? Reach out to us anytime!</p>
          
          <div className="info-item">
            <strong>📍 Address:</strong>
            <p>123 Beach Road, Chennai, Tamil Nadu, India</p>
          </div>

          <div className="info-item">
            <strong>📞 Phone:</strong>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-item">
            <strong>✉️ Email:</strong>
            <p>support@travelworld.com</p>
          </div>
        </div>

        {/* Right Side: Message Form */}
        <form className="contact-form" onSubmit={handleSend}>
          <h3>Send a Message</h3>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="4" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>

      </div>
    </div>
  );
}
export default Contact;