import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-[#121420] py-32 px-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#06b6d4] rounded-full mix-blend-screen filter blur-[200px] opacity-10 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#a855f7]">Contact</span> Me
          </h2>
          <h3 className="text-2xl font-semibold text-gray-400">Let's Work Together!</h3>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-6 max-w-2xl mx-auto bg-[#0b1120]/50 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-gray-800 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row gap-6">
            <input 
              type="text" 
              placeholder="Enter your name" 
              required 
              className="w-full bg-[#121420] border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] transition-all"
            />
            <input 
              type="email" 
              placeholder="Enter your Email" 
              required 
              className="w-full bg-[#121420] border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] transition-all"
            />
          </div>
          <input 
            type="text" 
            placeholder="Enter your subject" 
            required 
            className="w-full bg-[#121420] border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] transition-all"
          />
          <textarea 
            rows={6} 
            placeholder="Enter your Message" 
            required 
            className="w-full bg-[#121420] border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] transition-all resize-none"
          ></textarea>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit" 
            className="self-center md:self-end px-12 py-4 bg-gradient-to-r from-[#06b6d4] to-[#a855f7] text-white font-bold text-lg rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all mt-4"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
