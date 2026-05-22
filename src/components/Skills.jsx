import React from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "React.js", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "Tailwind CSS", level: 90 },
  { name: "Node.js", level: 80 },
  { name: "Express.js", level: 80 },
  { name: "MongoDB", level: 75 },
  { name: "Git & GitHub", level: 85 },
];

function Skills() {
  return (
    <section id="skills" className="w-full py-24 px-6 bg-black text-white relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[400px] h-[400px] bg-violet-600/20 rounded-full blur-3xl top-10 right-10"></div>

      <div className="max-w-5xl mx-auto">

        {/* Title */}
        <h2 className="text-5xl font-bold mb-12">
          My <span className="text-violet-500">Skills</span>
        </h2>

        {/* Skills */}
        <div className="space-y-6">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >

              <div className="flex justify-between mb-2">
                <span className="text-gray-300">{skill.name}</span>
                <span className="text-violet-400">{skill.level}%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-violet-600 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;