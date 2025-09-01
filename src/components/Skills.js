import React from "react";

function Skills() {
  const skills = ["React", "TailwindCSS", "JavaScript", "Python", "Node.js"];

  return (
    <section id="skills" className="py-20 text-center">
      <h2 className="text-3xl font-bold text-indigo-600 mb-10">Skills</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {skills.map((skill, index) => (
          <span key={index} className="px-6 py-3 bg-indigo-100 text-indigo-800 rounded-lg shadow font-semibold">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;
