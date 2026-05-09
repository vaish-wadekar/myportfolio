import React from 'react';
import { ReactTyped } from 'react-typed';
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-[#0b1120] text-white pt-20 px-8 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#a855f7] rounded-full mix-blend-screen filter blur-[200px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#06b6d4] rounded-full mix-blend-screen filter blur-[200px] opacity-20 pointer-events-none"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-12 relative z-10"
      >
        <div className="flex-1 text-center md:text-left">
          <motion.h1 variants={itemVariants} className="text-2xl md:text-3xl font-semibold mb-2 text-gray-400">
            Hello, It's me
          </motion.h1>
          <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            Vaishnavi Wadekar
          </motion.h2>
          <motion.h3 variants={itemVariants} className="text-2xl md:text-4xl font-semibold mb-6">
            And I'm a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#a855f7]">
              <ReactTyped
                strings={["Front - end Developer"]}
                typeSpeed={80}
                backSpeed={50}
                loop
              />
            </span>
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed max-w-2xl mx-auto md:mx-0">
            Passionate Front-end Developer skilled in React.js, JavaScript, and modern web technologies, with experience in building responsive and AI-integrated web applications. Interested in creating user-friendly interfaces, optimizing performance, and developing innovative real-world solutions through scalable frontend development.
          </motion.p>

          <motion.div variants={itemVariants} className="flex items-center justify-center md:justify-start gap-6 mb-10">
            {[
              { Icon: FaLinkedin, link: 'https://www.linkedin.com/in/vaishnavi-wadekar-4172b5259/' },
              { Icon: FaGithub, link: 'https://github.com/vaish-wadekar' },
              { Icon: FaTwitter, link: '#' },
              { Icon: FaInstagram, link: 'https://www.instagram.com/vaiishnavi.05?igsh=ZnludDJhd2Z2Znhj&utm_source=ig_contact_invite' }
            ].map((social, index) => (
              <motion.a
                key={index}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full border border-gray-700 bg-[#121420] text-gray-300 flex items-center justify-center text-2xl hover:border-[#06b6d4] hover:text-[#06b6d4] transition-colors duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]"
              >
                <social.Icon />
              </motion.a>
            ))}
          </motion.div>

          <motion.div variants={itemVariants}>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/assets/Vaishnavi-Wadekar-MERN-Stack-Developer_compressed.pdf"
              download
              className="inline-block px-10 py-4 bg-gradient-to-r from-[#06b6d4] to-[#a855f7] text-white font-bold rounded-full text-lg shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all duration-300"
            >
              Download Resume
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          style={{ y, opacity }}
          className="flex-1 flex justify-center mt-10 md:mt-0"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#06b6d4] to-[#a855f7] rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
            <img
              src="/assets/image.png.jpg"
              alt="Profile"
              className="w-72 h-72 md:w-[450px] md:h-[450px] object-cover rounded-full border-[8px] border-[#0b1120] relative z-10 filter grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Home;
