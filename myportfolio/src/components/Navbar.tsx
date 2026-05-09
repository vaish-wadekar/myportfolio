import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-3 bg-[#0b1120]/70 backdrop-blur-lg border-b border-gray-800/50 shadow-lg' : 'py-6 bg-transparent'
        }`}
    >
      <nav className="flex justify-between items-center px-8 max-w-7xl mx-auto">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#a855f7] tracking-wider cursor-pointer"
        >
          Portfolio
        </motion.div>
        <ul className="hidden md:flex space-x-8 text-gray-300 font-medium">
          {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
            <motion.li key={item} whileHover={{ y: -2 }}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-[#06b6d4] transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#06b6d4] to-[#a855f7] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
};

export default Navbar;
