import React from "react";
import { motion } from "framer-motion";
import projectsData from "./projectsData";

export default function Projects() {
  return (
    <section id="projects" className="w-full px-4 sm:px-8 md:px-16 py-16 bg-white dark:bg-gray-800">
      <h3 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Projects</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 w-full">
        {projectsData.map((project, index) => (
          <motion.div
            key={project.id}
            className="bg-gray-100 dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer w-full"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 sm:h-56 md:h-48 object-cover"
            />
            <div className="p-4 sm:p-6">
              <h4 className="text-lg sm:text-xl font-bold mb-2">{project.title}</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-4">
                {project.description}
              </p>
              <div className="flex space-x-4 text-xl sm:text-2xl">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 dark:text-white hover:text-blue-500 transition"
                >
                  <i className="fab fa-github"></i>
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 dark:text-white hover:text-blue-500 transition"
                >
                  <i className="fas fa-external-link-alt"></i>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
