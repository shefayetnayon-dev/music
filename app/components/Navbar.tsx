"use client";
import Link from 'next/link';
import { useState } from 'react';
import { FiMenu, FiX, FiSearch, FiUser, FiMusic  } from 'react-icons/fi';


export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Add your search logic here
  };

  return (
    <nav className="bg-gradient-to-r from-purple-900 to-indigo-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <div className="bg-white text-purple-900 font-bold text-xl px-3 py-1 rounded-lg">
                <Link href={'/'}> <FiMusic /></Link>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:block flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="search, Music and Airtist"
                className="w-full py-2 px-4 pl-10 pr-4 rounded-full bg-purple-700 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
              />
              <div className="absolute left-3 top-2.5 text-purple-300">
                <FiSearch className="h-5 w-5" />
              </div>
            </form>
          </div>

          {/* Desktop Login Icon */}
          <div className="hidden md:flex items-center">
            <button className="p-2 rounded-full hover:bg-purple-700 transition-colors duration-300">
              <FiUser className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md hover:bg-purple-700 focus:outline-none transition-colors duration-300"
            >
              {isMenuOpen ? (
                <FiX className="h-6 w-6" />
              ) : (
                <FiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-purple-800 shadow-lg">
          {/* Mobile Search Bar */}
          <div className="px-3 py-2">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="search, Music and Airtist"
                className="w-full py-2 px-4 pl-10 pr-4 rounded-full bg-purple-700 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
              />
              <div className="absolute left-3 top-2.5 text-purple-300">
                <FiSearch className="h-5 w-5" />
              </div>
            </form>
          </div>

          {/* Mobile Login Icon */}
          <div className="flex items-center px-3 py-2">
            <button className="flex items-center w-full p-2 rounded-md hover:bg-purple-700 transition-colors duration-300">
              <FiUser className="h-5 w-5 mr-2" />
              <span>Login</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}