import React from "react";
import { Link } from "react-router-dom";
import Chuks from "../assets/Chuks Kitchen.png";
import Uparrow from "../assets/Up arrow.png";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-amber-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <img
              src={Chuks}
              alt="Chuks Kitchen logo"
              className="h-8 w-auto mb-3"
            />
            <p className="text-sm text-gray-300 leading-relaxed max-w-xs">
              Bringing the authentic flavors of Nigerian home cooking to your
              table, with passion and care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-base mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                to="/explore"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Explore
              </Link>
              <Link
                to="/myorders"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                My Orders
              </Link>
              <Link
                to="#"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Account
              </Link>
              <Link
                to="#"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-base mb-4">Contact Us</h3>
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <p>+234 801 234 5678</p>
              <p>hello@chukskitchen.com</p>
              <p>123 Taste Blvd, Lagos, Nigeria</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-base mb-4">Follow Us</h3>
            <div className="flex flex-col gap-2">
              <a
                href="#"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href="#"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Twitter
              </a>
              <a
                href="#"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-amber-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            &copy; 2024 Chuks Kitchen. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center transition-colors"
            aria-label="Scroll to top"
          >
            <img src={Uparrow} alt="Back to top" className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
