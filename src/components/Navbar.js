import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-900 text-white fixed top-0 left-0 w-full shadow-md z-50">
      <a href="#home" className="text-2xl font-bold text-blue-400">
        S.A. Nitheesh
      </a>
      <ul className="flex space-x-6">
        <li>
          <a href="#home" className="hover:text-blue-400 transition">
            Home
          </a>
        </li>
        <li>
          <a href="#projects" className="hover:text-blue-400 transition">
            Projects
          </a>
        </li>
        <li>
          <a href ="#resume" className="hover:text-blue-400">
            Resume
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-blue-400 transition">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
