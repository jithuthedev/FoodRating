import React from "react";
import "./Footer.css";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section">
          <h2 className="footer-logo">FoodReview</h2>
          <p className="footer-text">
            Discover the best food around you. Honest reviews from real people.
          </p>
        </div>

        {/* Links */}
        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li>Home</li>
            <li>Reviews</li>
            <li>Top Rated</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3 className="footer-title">Contact</h3>
          <p className="footer-item"><Phone size={18}/> +91 98765 43210</p>
          <p className="footer-item"><Mail size={18}/> support@foodreview.com</p>
          <p className="footer-item"><MapPin size={18}/> Kochi, Kerala</p>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h3 className="footer-title">Follow Us</h3>
          <div className="footer-social">
            <Facebook />
            <Instagram />
            <Twitter />
            <Youtube />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} FoodReview —by Shyamjith Sasidharan All Rights Reserved.
      </div>
    </footer>
  );
}
