import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  return (
    <section  id="contact" className="w-full py-24 px-6 bg-black text-white relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[400px] h-[400px] bg-violet-600/20 rounded-full blur-3xl top-10 left-10"></div>

      <div className="max-w-5xl mx-auto text-center space-y-10">

        {/* Title */}
        <h2 className="text-5xl font-bold">
          Contact <span className="text-violet-500">Me</span>
        </h2>

        <p className="text-gray-400">
          Feel free to contact me for any opportunity or collaboration.
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Email */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="mailto:oumaimaoueldelalia@gmail.com"
            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg flex items-center gap-4"
          >
            <FaEnvelope className="text-violet-400 text-2xl" />
            <span className="text-gray-300">oumaimaoueldelalia@gmail.com</span>
          </motion.a>

          {/* Phone */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="tel:0725076216"
            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg flex items-center gap-4"
          >
            <FaPhone className="text-violet-400 text-2xl" />
            <span className="text-gray-300">07 25 07 62 16</span>
          </motion.a>

          {/* GitHub */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://github.com/ouma-cmd"
            target="_blank"
            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg flex items-center gap-4"
          >
            <FaGithub className="text-violet-400 text-2xl" />
            <span className="text-gray-300">GitHub Profile</span>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://www.linkedin.com/in/oumaima-oueldelalia-202762300/"
            target="_blank"
            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg flex items-center gap-4"
          >
            <FaLinkedin className="text-violet-400 text-2xl" />
            <span className="text-gray-300">LinkedIn Profile</span>
          </motion.a>

        </div>

      </div>
    </section>
  );
}

export default Contact;