import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col md:flex-row items-center justify-between px-8 py-20"
    >
      {/* Text Section */}
      <motion.div
        className="md:w-1/2 space-y-4"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Hi, I'm Babangida Musa
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          I'm a frontend developer passionate about building beautiful, clean, 
          and modern websites with React & Tailwind CSS. I focus on creating 
          smooth user experiences and responsive designs that work across all devices.
        </p>
       <button
  onClick={() => {
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
  }}
  className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition cursor-pointer"
>
  View My Work
</button>

      </motion.div>

      {/* Icon / Illustration Section */}
      <motion.div
        className="md:w-1/2 flex justify-center mt-10 md:mt-0"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <i className="fas fa-laptop-code text-[180px] text-blue-600"></i>
      </motion.div>
    </section>
  );
}
