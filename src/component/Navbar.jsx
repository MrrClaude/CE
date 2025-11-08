import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "/NoBackground.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md relative w-full z-50">
      <div className="max-w-screen-xl mx-auto px-4 py-3 md:py-4 flex flex-wrap items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src={logo} className="h-10" alt="Logo" />
          <span className="text-xl font-bold text-gray-800">MyCompany</span>
        </a>

        {/* Hamburger button for mobile */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center p-2 w-10 h-10 text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Menu */}
        <div
          className={`w-full md:flex md:w-auto md:items-center ${
            isOpen ? "flex flex-col mt-3 space-y-2 md:space-y-0 md:flex-row md:space-x-6" : "hidden"
          }`}
        >
          <ul className="flex flex-col md:flex-row md:items-center md:space-x-6 font-medium text-gray-700">
            <li>
              <Link
                to="/"
                className="block py-2 px-4 rounded-md hover:bg-blue-100 md:hover:bg-transparent md:hover:text-blue-700 transition"
              >
                Location
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="block py-2 px-4 rounded-md hover:bg-blue-100 md:hover:bg-transparent md:hover:text-blue-700 transition"
              >
                Price
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
