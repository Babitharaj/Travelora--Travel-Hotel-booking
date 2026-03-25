import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">Travelora</h2>
          <p className="text-sm leading-6">
            Explore the world with us. Book hotels, resorts and unforgettable
            travel experiences at the best prices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link
                to={"/"}
                className="hover:text-cyan-400 transition duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to={"/hotels"}
                className="hover:text-cyan-400 transition duration-300"
              >
                Destinations
              </Link>
            </li>
            <li>
              <Link
                to={"/hotels"}
                className="hover:text-cyan-400 transition duration-300"
              >
                Hotels
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-cyan-400 transition duration-300"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <Link
              to={"#"}
              className="hover:text-cyan-400 transition duration-300"
            >
              <FaFacebookF />
            </Link>
            <Link
              to={"#"}
              className="hover:text-cyan-400 transition duration-300"
            >
              <FaInstagram />
            </Link>
            <Link
              to={"#"}
              className="hover:text-cyan-400 transition duration-300"
            >
              <FaTwitter />
            </Link>
            <Link
              to={"#"}
              className="hover:text-cyan-400 transition duration-300"
            >
              <FaYoutube />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} TravelGo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
