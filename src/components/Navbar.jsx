import React, { useState } from "react";
import { Link } from "react-router-dom";
import Chuks from "../assets/Chuks Kitchen.png";

function Navbar({ activePage = "home" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "My Orders", path: "/myorders" },
    { name: "Account", path: "#" },
  ];

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img src={Chuks} alt="Chuks Kitchen logo" className="h-8 w-auto" />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-semibold text-sm transition-colors ${
                activePage === link.name.toLowerCase()
                  ? "text-orange-500"
                  : "text-gray-700 hover:text-orange-500"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/signin"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-6 py-2 rounded-md transition-colors"
          >
            Login
          </Link>
        </div>

        {/* Hamburger button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 pt-2 flex flex-col gap-3 bg-white border-t border-gray-100">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`font-semibold text-base py-2 px-3 rounded-md transition-colors ${
                activePage === link.name.toLowerCase()
                  ? "text-orange-500 bg-orange-50"
                  : "text-gray-700 hover:text-orange-500 hover:bg-orange-50"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/signin"
            onClick={() => setMenuOpen(false)}
            className="bg-orange-500 hover:bg-orange-600 text-white text-base font-semibold px-4 py-2.5 rounded-md text-center transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
