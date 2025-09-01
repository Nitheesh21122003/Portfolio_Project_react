import React from "react";

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6 py-20"
    >
      <h2 className="text-4xl font-bold text-gray-800 mb-10">🚀 My Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-500">Portfolio Website</h3>
          <p className="text-gray-600 mt-2">
            A personal portfolio built using React & TailwindCSS.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-500">Banking Portal</h3>
          <p className="text-gray-600 mt-2">
            A role-based Flask banking system with customer, employee, and manager dashboards.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-500">Smart Railway Gate</h3>
          <p className="text-gray-600 mt-2">
            IoT-based automatic railway gate system using IR sensors & ESP32.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
