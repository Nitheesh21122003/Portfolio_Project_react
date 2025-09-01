import React from "react";
import resumeImage from "../assets/resume.jpg"; // ✅ Import your image

const Resume = () => {
  return (
    <section id="resume" className="bg-gray-100 py-16">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center md:space-x-12">
        
        {/* Left Side - Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={resumeImage}
            alt="Resume Preview"
            className="rounded-2xl shadow-lg border-4 border-gray-300 w-80 md:w-[400px]"
          />
        </div>

        {/* Right Side - Buttons */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">My Resume</h2>
          <p className="text-gray-600 mb-6">
            Here’s my professional resume. You can view it online or download a copy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/resume.pdf"   // ✅ Put your actual resume file here
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-blue-700 transition"
            >
              View Resume
            </a>

            <a
              href="/resume.pdf"   // ✅ Same file but with download option
              download
              className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-green-700 transition"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
