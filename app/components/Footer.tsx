// components/Footer.tsx
import React from 'react';
import { FiMusic } from 'react-icons/fi';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xl px-3 py-1 rounded-lg">
                <FiMusic />
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              This is the best music service in the world for Free Music. This site created by Shefayet Nayon. 
            </p>
            <div className="flex space-x-4">
              {/* Social Media Icons */}
              <a
                href="#"
                className="bg-gray-800 hover:bg-purple-600 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                aria-label="facebook"
              >
                <FaFacebookF className="w-5 h-5 text-white" />
              </a>

              <a
                href="#"
                className="bg-gray-800 hover:bg-purple-600 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                aria-label="twitter"
              >
                <FaTwitter className="w-5 h-5 text-white" />
              </a>

              <a
                href="#"
                className="bg-gray-800 hover:bg-purple-600 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                aria-label="instagram"
              >
                <FaInstagram className="w-5 h-5 text-white" />
              </a>

              <a
                href="#"
                className="bg-gray-800 hover:bg-purple-600 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                aria-label="youtube"
              >
                <FaYoutube className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-purple-400">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Songs', 'Albums', 'Artists', 'Playlists'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center"
                  >
                    <span className="mr-2">›</span> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-purple-400">Contact</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <span className="mr-2 text-purple-400">📞</span>
                <span>+880 18225****</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-purple-400">✉️</span>
                <span>shefayetnayon@aol.com</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-purple-400">📍</span>
                <span>Chuadanga, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Shefayet Nayon. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-500 hover:text-white transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
