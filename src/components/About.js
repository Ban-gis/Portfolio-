import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="px-4 sm:px-8 py-16 sm:py-20 bg-gray-50 dark:bg-gray-900">
      <motion.div
        className="max-w-3xl mx-auto text-center space-y-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }} // animate every time in view
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-2xl sm:text-3xl font-bold mb-4">About Me</h3>
        <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
          Hi! I'm <span className="font-semibold">Babangida Musa</span>, a passionate frontend developer.  
          I love turning ideas into beautiful and functional web interfaces.  
          My focus is on creating <i className="fas fa-mobile-alt text-blue-500"></i> responsive, <i className="fas fa-paint-brush text-pink-500"></i> visually appealing, and <i className="fas fa-rocket text-green-500"></i> high-performing websites.
        </p>
        <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
          I specialize in <i className="fab fa-react text-cyan-500"></i> React, <i className="fab fa-js-square text-yellow-500"></i> JavaScript, and <i className="fas fa-layer-group text-purple-500"></i> Tailwind CSS.  
          I enjoy solving problems, learning new technologies, and building projects that make an impact.
        </p>

        <div className="flex justify-center space-x-4 sm:space-x-6 mt-4 text-xl sm:text-2xl">
          <i className="fas fa-laptop-code text-blue-600"></i>
          <i className="fas fa-lightbulb text-yellow-500"></i>
          <i className="fas fa-heart text-red-500"></i>
        </div>
      </motion.div>
    </section>
  );
}
