import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#121420] text-white py-32 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 md:gap-32">

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 w-full flex justify-center md:justify-end relative"
        >
          {/* Decorative elements behind image */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#06b6d4] to-[#a855f7] rounded-[50px] blur-3xl opacity-20 -z-10 transform scale-110"></div>
          <img
            src="/assets/image.png.jpg"
            alt="Vaishnavi Wadekar"
            className="w-72 md:w-96 rounded-[50px] border border-gray-800 object-cover shadow-2xl relative z-10"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex-1 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#a855f7]">Me</span>
          </h2>
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-300">
            Front-end Developer
          </h3>
          <p className="text-lg md:text-xl leading-relaxed text-gray-400 mb-8 max-w-2xl mx-auto md:mx-0">
            Hi there! I'm Vaishnavi Wadekar, a passionate Front-end Developer with a keen eye for detail and a love for
            crafting seamless user experiences. With over 2 years of hands-on experience in front-end development, I have honed my skills in HTML, CSS, and
            JavaScript, turning design concepts into pixel-perfect, interactive websites and web applications. I specialize in modern front-end frameworks like React, which allows me to build dynamic and scalable user
            interfaces with ease. And in Backend, I specialize in ExpressJS, NodeJS, MongoDB.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#experience"
            className="inline-block px-8 py-3 border border-gray-700 bg-[#0b1120] text-gray-300 font-bold text-lg rounded-full hover:border-[#06b6d4] hover:text-[#06b6d4] transition-colors duration-300 shadow-lg"
          >
            My Experience
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
