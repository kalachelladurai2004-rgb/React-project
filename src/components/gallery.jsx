import React from "react";
import { Link } from "react-router-dom";
import img1 from "../images/paris.jpg";
import img2 from "../images/maldives.jpg";
import img3 from "../images/temple.jpg";
import img4 from "../images/mountain.jpg";
import img5 from "../images/island.jpg";
import img6 from "../images/manali.jpg";
import "./gallery.css";
import "./navbar";
function Gallery(){
    return (
    <div className="gallery-page">
      <div className="gal-header">
        <p className="gal-small">OUR GALLERY</p>
        <h1>Memorable Travel Moments</h1>
      </div>

      <div className="gal-grid">
        
        {/* Photo 1 */}
        <div className="gal-card">
          <img src={img1} alt="Paris Tour" />
          <div className="gal-overlay"><h3>Paris, France</h3>
            <p>Eiffel Tower View</p>
          </div>
        </div>

        {/* Photo 2 */}
        <div className="gal-card">
          <img src={img2} alt="Maldives Resort" />
          <div className="gal-overlay">
            <h3>Maldives</h3>
            <p>Luxury Water Villas</p>
          </div>
        </div>

        {/* Photo 3 */}
        <div className="gal-card">
          <img src={img3} alt="Bali Temple" />
          <div className="gal-overlay">
            <h3>Bali, Indonesia</h3>
            <p>Tropical Paradise</p>
          </div>
        </div>

        {/* Photo 4 */}
        <div className="gal-card">
          <img src={img4} alt="Mountain Trek" />
          <div className="gal-overlay">
            <h3>Swiss Alps</h3>
            <p>Mountain Adventure</p>
          </div>
        </div>

        {/* Photo 5 */}
        <div className="gal-card">
          <img src={img5} alt="Tropical Beach" />
          <div className="gal-overlay">
            <h3>Bora Bora</h3>
            <p>Crystal Clear Beach</p>
          </div>
        </div>

        {/* Photo 6 */}
        <div className="gal-card">
          <img src={img6} alt="Hill Station" />
          <div className="gal-overlay">
            <h3>Manali, India</h3>
            <p>Snowy Peaks</p>
          </div>
        </div>

      </div>
    </div>
  );
}
export default Gallery;