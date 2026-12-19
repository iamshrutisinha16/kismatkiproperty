import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-prompt">
          <div>
            <span>YOUR NEXT MOVE</span>
            <h2>Explore property opportunities across India.</h2>
          </div>
          <Link to="/contact" className="site-footer-cta">
            Talk to our team <FaArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <Link to="/" className="site-footer-logo" aria-label="Kismat Ki Property home">
              <img src="/assets/kkplogo.png" alt="Kismat Ki Property" />
            </Link>
            <p>
              Find a place that fits your next chapter. Explore property options
              and exchange possibilities in the cities you choose.
            </p>
            <div className="site-footer-socials" aria-label="Follow us">
              <a href="https://www.facebook.com/kismatkiproperty.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://www.instagram.com/kismatkiproperty_rb" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/company/RishabBajaj" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="https://twitter.com/@RishabB48486844" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="https://wa.me/918595076589" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="https://youtube.com/@kismatkiproperty" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <FaYoutube />
              </a>
            </div>
            <img className="site-footer-store" src="/assets/Google play.webp" alt="Get it on Google Play" />
          </div>

          <nav className="site-footer-links" aria-label="Company links">
            <h3>Explore</h3>
            <ul>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/properties">Properties</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/media">Media</Link></li>
            </ul>
          </nav>

          <nav className="site-footer-links" aria-label="Support links">
            <h3>Support</h3>
            <ul>
              <li><Link to="/faq">FAQs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/terms">Terms</Link></li>
              <li><Link to="/privacy">Privacy policy</Link></li>
            </ul>
          </nav>

          <div className="site-footer-contact">
            <h3>Get in touch</h3>
            <address className="site-footer-contact-row">
              <FaMapMarkerAlt aria-hidden="true" />
              <span>
                B-1/628, 2nd Floor, Pillar No. 570, Near Dell Showroom,
                Janakpuri East Metro Station, New Delhi
              </span>
            </address>
            <a className="site-footer-contact-row" href="mailto:Rishabbajajfilms@gmail.com">
              <FaEnvelope aria-hidden="true" />
              <span>Rishabbajajfilms@gmail.com</span>
            </a>
            <a className="site-footer-contact-row" href="tel:+918595076589">
              <FaPhoneAlt aria-hidden="true" />
              <span>+91 85950 76589</span>
            </a>
            <p className="site-footer-contact-row">
              <FaClock aria-hidden="true" />
              <span>Mon - Sat, 10AM to 7PM</span>
            </p>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© {currentYear} Kismat Ki Property. All rights reserved.</p>
          <p>Property transfers depend on due diligence, availability and mutual agreement.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
