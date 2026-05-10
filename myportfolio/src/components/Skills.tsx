import React from 'react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const technicalSkills = [
    { name: 'React JS', icon: '/assets/ReactIcon.png', percent: 80 },
    { name: 'Javascript', icon: '/assets/JavascriptIcon.png', percent: 80 },
    { name: 'TypeScript', icon: '/assets/TypeScriptIcon.png', percent: 80 },
    { name: 'Node JS', icon: '/assets/Node.js.png', percent: 60 },
    { name: 'Mongo DB', icon: '/assets/MongoDB.png', percent: 70 },
    { name: 'Tailwind CSS', icon: '/assets/Tailwind CSS.png', percent: 90 },
    { name: 'CSS', icon: '/assets/c++.png', percent: 90 },
  ];

  const professionalSkills = [
    { name: 'Programming', percent: 80, dashoffset: 56.52 },
    { name: 'Communication', percent: 70, dashoffset: 84.78 },
    { name: 'Problem Solving', percent: 65, dashoffset: 98.91 },
    { name: 'Team Work', percent: 85, dashoffset: 42.39 },
  ];

  return (
    <section id="skills" className="bg-[#121420] py-24 px-8 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold text-center mb-20"
        >
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#a855f7]">Skills</span>
        </motion.h2>

        <div className="flex flex-col md:flex-row justify-between gap-16">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-lg mx-auto w-full bg-[#0b1120]/50 p-8 rounded-3xl border border-gray-800 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-semibold text-center border-b border-gray-700 pb-4 mb-10 text-gray-300">
              Technical Skills
            </h3>
            <div className="space-y-8">
              {technicalSkills.map((skill, index) => (
                <div key={index}>
                  <div className="flex items-center gap-3 mb-3">
                    <img src={skill.icon} alt={skill.name} className="w-8 h-8 object-contain drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]" />
                    <span className="text-lg font-medium text-gray-300">{skill.name}</span>
                  </div>
                  <div className="bg-[#121420] h-3 rounded-full relative w-full overflow-hidden border border-gray-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                      className="bg-gradient-to-r from-[#06b6d4] to-[#a855f7] h-full rounded-full relative"
                    >
                      <div className="absolute right-0 top-0 bottom-0 w-10 bg-white/20 blur-[2px] rounded-full"></div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Professional Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 max-w-2xl mx-auto w-full bg-[#0b1120]/50 p-8 rounded-3xl border border-gray-800 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-semibold text-center border-b border-gray-700 pb-4 mb-10 text-gray-300">
              Professional Skills
            </h3>
            <div className="grid grid-cols-2 gap-10 justify-items-center">
              {professionalSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
                  className="flex flex-col items-center group"
                >
                  <div className="relative w-32 h-32 mb-4">
                    <svg className="w-full h-full -rotate-90 drop-shadow-[0_0_10px_rgba(6,182,212,0.3)]" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="#121420"
                        strokeWidth="8"
                        fill="none"
                      />
                      <motion.circle
                        initial={{ strokeDashoffset: 282.6 }}
                        whileInView={{ strokeDashoffset: skill.dashoffset }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: "easeOut", delay: 0.8 }}
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray="282.6"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#06b6d4" />
                          <stop offset="100%" stopColor="#a855f7" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#a855f7]">
                        {skill.percent}%
                      </span>
                    </div>
                  </div>
                  <p className="text-lg font-medium text-center text-gray-300 group-hover:text-white transition-colors">
                    {skill.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
