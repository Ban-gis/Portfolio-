import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar({ toggleTheme, darkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  const links = ["Home", "Projects", "About", "Contact"];

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">MyPortfolio</h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:text-blue-500 transition"
            >
              {link}
            </a>
          ))}

          {/* Dark/Light Toggle */}
          <button
            onClick={toggleTheme}
            className="ml-4 px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="text-gray-800 dark:text-white text-2xl"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
          >
            <i
              className={`fas ${isOpen ? "fa-times" : "fa-bars"} text-2xl text-gray-800 dark:text-white`}
            ></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu with Framer Motion */}
      <motion.div
        className="md:hidden bg-white dark:bg-gray-800 overflow-hidden"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col space-y-4 px-6 py-4">
          {links.map((link, index) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-500 transition"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -20 }}
              transition={{ delay: isOpen ? index * 0.1 : 0 }}
            >
              {link}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </nav>
  );
}
