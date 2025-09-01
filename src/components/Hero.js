import React from "react";
import profile from "../assets/hero.png";
import { FaLinkedin, FaFacebook, FaTwitter } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-blue-950 px-6 py-20"
    >
      {/* Profile Image */}
      <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img
          src={profile}
          alt="Profile"
          className="w-64 h-64 object-cover rounded-full border-4 border-blue-400 shadow-lg"
        />
      </div>

      {/* Text Content */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Hi, I'm <span className="text-blue-500">S.A. Nitheesh</span>
        </h1>
        <p className="text-lg text-gray-600 mt-4">
          Full Stack Developer | Tech Enthusiast 🚀
          <p>
            I wish to work in a growth-oriented organizationnand contribute to the development
            of the organization by utilizing my skills and knowledge.
          </p>
        </p>

        {/* Social Icons */}
        <div className="flex justify-center md:justify-start space-x-6 mt-6">
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-blue-600 hover:text-blue-800 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-blue-500 hover:text-blue-700 transition"
          >
            <FaFacebook />
          </a>
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-sky-400 hover:text-sky-600 transition"
          >
            <FaTwitter />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
