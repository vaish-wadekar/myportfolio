import React from 'react';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Amazon Clone',
      description: 'A fully functional Amazon clone with e-commerce features including cart management and checkout.',
      tech: ['React', 'Node.js', 'MongoDB'],
      image: '/assets/amazo.jpg',
      liveLink: 'https://aamazone-clone.netlify.app',
      githubLink: 'https://vaish-wadekar.github.io/Amazon-web/',
    },
    {
      title: 'Tours-Travels-Web',
      description: 'A beautiful travel agency website to book tours, view destinations, and read travel blogs.',
      tech: ['React', 'Tailwind', 'Express'],
      image: '/assets/ToursTWeb.jpg',
      liveLink: 'https://aamazone-clone.netlify.app', 
      githubLink: 'https://github.com/vaish-wadekar/Tours-TravelWeb',
    },
    {
      title: 'Car Showroom Management System',
      description: 'A dashboard application for managing car inventory, sales, and customer relationships.',
      tech: ['MERN Stack', 'Redux', 'JWT'],
      image: '/assets/CarShowroom Web.png',
      liveLink: 'https://aamazone-clone.netlify.app', 
      githubLink: 'https://github.com/vaish-wadekar/Tours-TravelWeb', 
    },
    {
      title: 'New Project Placeholder',
      description: 'A brief description of this amazing new project you have built. You can add more details here.',
      tech: ['Next.js', 'Framer Motion'],
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      liveLink: '#', 
      githubLink: '#', 
    },
    {
      title: 'Another Awesome App',
      description: 'Showcasing another complex web application that solves real-world problems beautifully.',
      tech: ['React Native', 'Firebase'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      liveLink: '#', 
      githubLink: '#', 
    },
    {
      title: 'Portfolio Design',
      description: 'This very portfolio! Built with modern web technologies, fluid animations, and premium UI design.',
      tech: ['React', 'Tailwind CSS', 'Vite'],
      image: '/assets/image.png.jpg',
      liveLink: '#', 
      githubLink: '#', 
    },
  ];

  return (
    <section id="projects" className="bg-[#0b1120] py-32 px-8 text-white relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-to-tr from-[#06b6d4]/10 to-[#a855f7]/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#a855f7]">Featured</span> Projects
          </h2>
          <p className="text-xl text-gray-400">Some of my recent work</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-[#121420]/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-gray-800 hover:border-[#06b6d4]/50 transition-all duration-500 group flex flex-col h-full"
            >
              <div className="relative overflow-hidden h-60">
                <div className="absolute inset-0 bg-[#06b6d4]/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-[#06b6d4] transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-6 flex-grow">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-mono px-3 py-1 bg-[#0b1120] text-[#a855f7] border border-[#a855f7]/30 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-auto">
                  <a 
                    href={project.liveLink} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 text-center py-2.5 bg-gradient-to-r from-[#06b6d4] to-[#a855f7] text-white font-bold rounded-lg hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all duration-300 transform active:scale-95"
                  >
                    Live Demo
                  </a>
                  <a 
                    href={project.githubLink} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 text-center py-2.5 bg-[#0b1120] text-white border border-gray-700 font-bold rounded-lg hover:border-[#a855f7] hover:text-[#a855f7] transition-all duration-300 transform active:scale-95"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
