import React from "react";

function Navbar() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/30 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-3xl font-bold text-white cursor-pointer">
          O<span className="text-violet-500">.</span>
        </h1>

        {/* Links */}
        <ul className="hidden md:flex gap-10 text-white font-medium">
          <li
            onClick={() => scrollToSection("home")}
            className="hover:text-violet-400 duration-300 cursor-pointer"
          >
            Home
          </li>

          <li
            onClick={() => scrollToSection("about")}
            className="hover:text-violet-400 duration-300 cursor-pointer"
          >
            About
          </li>

          <li
            onClick={() => scrollToSection("skills")}
            className="hover:text-violet-400 duration-300 cursor-pointer"
          >
            Skills
          </li>

          <li
            onClick={() => scrollToSection("projects")}
            className="hover:text-violet-400 duration-300 cursor-pointer"
          >
            Projects
          </li>

          <li
            onClick={() => scrollToSection("contact")}
            className="hover:text-violet-400 duration-300 cursor-pointer"
          >
            Contact
          </li>
        </ul>

        {/* Button */}
        <a
          href="/CV (1).pdf"
          download
          className="px-5 py-2 rounded-full border border-violet-500 text-white hover:bg-violet-600 duration-300"
        >
          Download CV
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
