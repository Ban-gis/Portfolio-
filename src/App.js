import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    localStorage.setItem("theme", !darkMode ? "dark" : "light");
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="font-sans bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-white transition-all duration-300">
        <Navbar toggleTheme={toggleTheme} darkMode={darkMode} />
        <Hero />
        <Projects />
        <About />
        <Contact />
      </div>
    </div>
  );
}
