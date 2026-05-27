import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';
import { projectsData } from '../data/portfolio';
import { staggerContainer } from '../animations/variants';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', ...new Set(projectsData.map(p => p.category))];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen py-32 px-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.05),transparent)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          title="Innovations & Inquiry"
          subtitle="A portfolio of analytical research, industrial projects, and scientific investigations"
        />

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-20"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3 rounded-2xl font-bold transition-all duration-500 border-2 ${activeFilter === category
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-xl shadow-blue-500/20 px-10'
                  : 'bg-white/5 text-slate-400 border-white/5 hover:border-white/20 hover:text-white'
                }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} delay={idx * 0.1} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Project Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-24 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-slate-900/50 rounded-full border border-slate-800">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
              Catalogue of {filteredProjects.length} scientific works
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
