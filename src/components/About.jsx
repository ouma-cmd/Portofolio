import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="w-full py-24 px-6 bg-black text-white relative overflow-hidden"
    >
      {/* Glow background */}
      <div className="absolute w-[400px] h-[400px] bg-violet-600/20 rounded-full blur-3xl top-10 left-10"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-5xl font-bold">
            About <span className="text-violet-500">Me</span>
          </h2>

          <p className="text-gray-400 leading-8">
            Développeuse Fullstack JavaScript Junior passionnée par la création
            d’applications web modernes et performantes.
            <br />
            <br />
            Je transforme des idées en projets concrets en utilisant React,
            Node.js et MongoDB.
            <br />
            <br />
            Curieuse et motivée, je cherche un stage ou une opportunité pour
            évoluer dans le développement web.
          </p>

          <a
            href="/CV (1).pdf"
            download
            className="px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-700 duration-300 shadow-lg shadow-violet-500/30"
            Download
            CV
          >
            Download CV
          </a>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* FRONTEND */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:scale-105 duration-300">
            <h3 className="text-xl font-semibold text-violet-400">
              Frontend Development
            </h3>

            <p className="text-gray-400 mt-2">
              React.js, JavaScript ES6+, HTML5, CSS3, Tailwind CSS, Figma
            </p>
          </div>

          {/* BACKEND */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:scale-105 duration-300">
            <h3 className="text-xl font-semibold text-violet-400">
              Backend Development
            </h3>

            <p className="text-gray-400 mt-2">
              Node.js, Express.js, REST API, CRUD, JWT, PHP
            </p>
          </div>

          {/* EXPERIENCE */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:scale-105 duration-300">
            <h3 className="text-xl font-semibold text-violet-400">
              Experience & Projects
            </h3>

            <p className="text-gray-400 mt-2">
              GameExplorer (React SPA API RAWG) <br />
              CrowdFunding API (Node.js + JWT + MongoDB) <br />
              SubLedger API (Auth + Roles + Transactions)
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
