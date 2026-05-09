import React from 'react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  const experiences = [
    {
      company: 'TEKHNOLOGIA INNOVATIONS INDIA PRIVATE LIMITED',
      role: 'Front-end Developer',
      duration: 'June 2025 - Present',
      description: "Developing scalable and responsive web applications using React.js, JavaScript, and modern frontend technologies. Working on AI-integrated platforms including smart media management systems with features such as face recognition, album sharing, role-based access, location-based filtering, and real-time API integrations. Collaborating with backend and AI teams to integrate Node.js and Python APIs while optimizing UI/UX, application performance, and user experience across multiple modules and dashboards."
    },
  ];

  return (
    <section id="experience" className="bg-[#0b1120] py-24 px-8 text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#06b6d4] rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#a855f7] rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#a855f7]">Experience</span>
          </h2>
          <p className="text-xl text-gray-400">Where I've worked and what I've done</p>
        </motion.div>

        <div className="relative border-l-2 border-gray-800 ml-4 md:ml-0 md:border-l-0 md:space-y-16">
          {/* Central Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-800"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row justify-between items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
            >
              {/* Dot */}
              <div className="absolute -left-[9px] md:left-1/2 md:-ml-[9px] w-4 h-4 rounded-full bg-gradient-to-r from-[#06b6d4] to-[#a855f7] border-4 border-[#0b1120] z-10 shadow-[0_0_10px_#a855f7]"></div>

              <div className="w-full md:w-[45%] pl-8 md:pl-0">
                <div className="bg-[#121420]/80 backdrop-blur-md p-6 rounded-2xl border border-gray-800 hover:border-[#06b6d4]/50 transition-colors duration-300">
                  <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                  <h4 className="text-xl font-semibold text-[#06b6d4] mb-2">{exp.company}</h4>
                  <p className="text-sm text-gray-400 mb-4 font-mono">{exp.duration}</p>
                  <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
