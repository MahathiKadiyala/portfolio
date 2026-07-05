import { useState, useEffect } from "react";
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <a
          href="#"
          className="text-2xl font-bold text-blue-600"
        >
          Mahathi
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-blue-600 transition"
            >
              {link.name}
            </a>
          ))}

          <button
            onClick={() => setDark(!dark)}
            className="text-xl"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>

        </div>

        {/* Mobile Buttons */}
        <div className="md:hidden flex items-center gap-4">

          <button onClick={() => setDark(!dark)}>
            {dark ? <FaSun /> : <FaMoon />}
          </button>

          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden bg-white dark:bg-slate-900 px-6 pb-6">

          {links.map((link) => (

            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 hover:text-blue-600"
            >
              {link.name}
            </a>

          ))}

        </div>

      )}
    </nav>
  );
}