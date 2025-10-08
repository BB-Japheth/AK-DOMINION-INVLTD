import React from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#home" className="hover:text-blue-400">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-400">
                  About
                </a>
              </li>
              <li>
                <a href="/apartments" className="hover:text-blue-400">
                  Apartments
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-400">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">AK Dominion</h4>
            <p className="text-gray-400 leading-relaxed">
              Delivering excellence in construction, engineering, real estate,
              and commerce. Our commitment is to quality, innovation, and trust.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a
                  href="mailto:dominionluxuryapartment@gmail.com"
                  className="hover:text-blue-400 flex items-center gap-2"
                >
                  <FaEnvelope className="text-xl" /> Email Us
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/233599463533?text=Hello%20AK%20Dominion%2C%20I'm%20interested%20in%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 flex items-center gap-2"
                >
                  <FaWhatsapp className="text-xl text-green-400" /> Chat on
                  WhatsApp
                </a>
              </li>
              <li>
                <span className="block text-gray-400">
                  Address: Dominion Plaza, Accra, Ghana
                </span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a
                href="mailto:dominionluxuryapartment@gmail.com"
                className="text-blue-400 hover:text-blue-300 transition-transform transform hover:scale-110"
              >
                <FaEnvelope className="text-2xl" />
              </a>
              <a
                href="https://wa.me/233599463533?text=Hello%20AK%20Dominion%2C%20I'm%20interested%20in%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 hover:text-green-300 transition-transform transform hover:scale-110"
              >
                <FaWhatsapp className="text-2xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 pt-5 text-center text-gray-400">
          <p>
            Website made with <span className="text-red-500">❤️</span> by{" "}
            <a
              href="https://1upmediaghana.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              1UP Media Ghana
            </a>
          </p>
          <p className="text-sm mt-2">
            &copy; {new Date().getFullYear()} AK Dominion. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
