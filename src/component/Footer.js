 import React from "react";
import { Link } from "react-router-dom";
import SignupForm from "./SignupForm"
import { FaInstagram, FaFacebookF, FaTwitter, FaTumblr, FaPinterestP } from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black text-white px-4 md:px-16 py-12">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">
      
        <div>
          <h4 className="text-sm font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">Services</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4">Customer Service</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/profile">My Account</Link></li>
            <li><Link to="/bookings">Book Appointment</Link></li>
          </ul>
        </div>

        
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto  mt-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Social Icons */}
        <div className="flex space-x-4">
          <a href="#"><FaInstagram className="w-5 h-5" /></a>
          <a href="#"><FaFacebookF className="w-5 h-5" /></a>
          <a href="#"><FaTwitter className="w-5 h-5" /></a>
         
        </div>

        {/* Legal Links */}
        <div className="text-gray-400 text-xs flex flex-wrap justify-center gap-4">
          <Link to="/sitemap">Sitemap</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="text-sm text-gray-400 hover:text-white underline"
        >
          BACK TO TOP ↑
        </button>
      </div>

      {/* Bottom Legal */}
      <p className="text-gray-500 text-xs text-center mt-4">
        © 2025 Genome Diagnostic — All Rights Reserved.
      </p>
    </footer>
  );
}
