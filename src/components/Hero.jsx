import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-b from-black via-[#0a0118] to-black text-white flex items-center px-6 relative overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-3xl top-20 right-20"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12">
        {/* LEFT */}
        <div className="space-y-6 z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-violet-400 text-xl"
          >
            Hi, I'm 👋
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-7xl md:text-[120px] font-bold leading-tight"
          >
            Oueldelalia <br />
            <span className="text-violet-500">Oumaima</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-block px-5 py-2 rounded-full border border-violet-500 bg-white/5 backdrop-blur-lg"
          >
            Full Stack Developer
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-gray-400 max-w-lg leading-8"
          >
            I build modern, responsive and user friendly web applications that
            bring ideas to life.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex gap-5"
          >
            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 rounded-full bg-violet-600 hover:bg-violet-700 duration-300 shadow-lg shadow-violet-500/30"
            >
              View My Work
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 rounded-full border border-white/20 hover:border-violet-500 duration-300"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >
          {/* Glow */}
          <div className="absolute w-[350px] h-[350px] bg-violet-600/20 rounded-full blur-3xl"></div>

          {/* Circle */}
          <div className="absolute w-[520px] h-[520px] border border-violet-500/20 rounded-full blur-sm"></div>

          {/* Image */}
          <img
            src="/profile.png"
            alt="profile"
            className="relative z-10 w-[420px] h-[520px] object-cover object-top rounded-[50px] border border-violet-500/30 shadow-2xl hover:scale-105 duration-500"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
