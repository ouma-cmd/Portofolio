import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "GameExplorer",
    desc: "SPA React app using RAWG API with search, filters and pagination.",
    tech: "React, Tailwind, API, Axios",
    github: "https://github.com/walid0dev/GXP",
  },
  {
    title: "CrowdFunding API",
    desc: "Secure backend API for crowdfunding with JWT authentication.",
    tech: "Node.js, Express, MongoDB, JWT",
    github: "https://github.com/ouma-cmd/Crowdfunder",
  },
  {
    title: "SubLedger API",
    desc: "Subscription management system with roles and transactions.",
    tech: "Node.js, MongoDB, JWT, bcrypt",
    github: "https://github.com/ouma-cmd/API-SubLedger",
  },
];

function Projects() {
  return (
    <section id="projects" className="w-full py-24 px-6 bg-black text-white relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute w-[400px] h-[400px] bg-violet-600/20 rounded-full blur-3xl top-10 right-10"></div>
      <div className="absolute w-[300px] h-[300px] bg-pink-500/10 rounded-full blur-3xl bottom-10 left-10"></div>

      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-5xl font-bold mb-12">
          My <span className="text-violet-500">Projects</span>
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:scale-105 duration-300"
            >
              {/* Title */}
              <h3 className="text-xl font-semibold text-violet-400">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mt-3 leading-7">{project.desc}</p>

              {/* Tech */}
              <div className="mt-4 text-sm text-gray-500">{project.tech}</div>

              {/* Links */}
              <div className="flex gap-3 mt-6">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full border border-violet-500 hover:bg-violet-600 duration-300 text-sm"
                >
                  GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
