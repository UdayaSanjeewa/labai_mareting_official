import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-[#0e2a4f] to-[#18355b] text-white pt-10 pb-6 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo and Tagline */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Laabai Marketing</h2>
          <p className="text-sm">Quality Products. Affordable Prices.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#home" className="hover:underline">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="#products" className="hover:underline">
                Products
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-sm">
            Maithree Road,
            <br />
            Weedagama,
            <br />
            Bandaragama
          </p>
          <p className="text-sm mt-2">Phone: 077 811 5720</p>
          <p className="text-sm">Email: laabaimarketing@gmail.com</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="https://www.facebook.com/share/1AK5j2CNCX/"
              className="hover:text-yellow-300"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-yellow-300" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-300" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-300" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white mt-8 pt-4 text-center text-sm">
        © 2025 Laabai Marketing. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
