import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaTelegramPlane } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glass py-2 shadow-lg" : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <span className="text-2xl font-black bg-gradient-to-r from-cyan-vibrant to-purple-vibrant bg-clip-text text-transparent tracking-tighter">
              SHODIYOR.
            </span>
          </div>

          <div className="hidden md:block text-sm">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-cyan-vibrant transition-all duration-300 font-mono tracking-wide"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-300 hover:text-cyan-vibrant transition-all hover:scale-110">
              <FaGithub size={22} />
            </a>
            <a href="#" className="text-gray-300 hover:text-cyan-vibrant transition-all hover:scale-110">
              <FaLinkedin size={22} />
            </a>
            <a href="#" className="text-gray-300 hover:text-cyan-vibrant transition-all hover:scale-110">
              <FaTelegramPlane size={22} />
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-cyan-vibrant hover:text-white"
            >
              {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="md:hidden fixed inset-0 z-40 bg-deep-dark/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8"
          >
             <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 text-cyan-vibrant">
                <HiX size={32} />
             </button>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-3xl font-bold text-gray-300 hover:text-cyan-vibrant transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="flex space-x-8 pt-8 border-t border-white/10 w-48 justify-center">
                <a href="#" className="text-cyan-vibrant"><FaGithub size={28} /></a>
                <a href="#" className="text-cyan-vibrant"><FaLinkedin size={28} /></a>
                <a href="#" className="text-cyan-vibrant"><FaTelegramPlane size={28} /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
