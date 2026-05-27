import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import SkillBar from '../components/SkillBar';
import SectionHeader from '../components/SectionHeader';
import { skillsData } from '../data/portfolio';
import { staggerContainer, staggerItem } from '../animations/variants';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Laboratory Skills');
  const categories = Object.keys(skillsData);

  return (
    <div className="min-h-screen py-32 px-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Field Expertise"
          subtitle="A comprehensive technical skillset developed through intensive academic and practical training"
        />

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3 rounded-2xl font-bold transition-all duration-500 border-2 ${activeCategory === category
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-lg shadow-blue-500/20 px-10'
                : 'bg-white/5 text-slate-400 border-white/5 hover:border-white/20 hover:text-white'
                }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          key={activeCategory}
        >
          <Card variant="glass" className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
              <h3 className="text-3xl font-black text-white italic">{activeCategory}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {skillsData[activeCategory].map((skill, idx) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={idx * 0.05}
                />
              ))}
            </div>
          </Card>
        </motion.div>

        {/* All Skills Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32"
        >
          <h2 className="text-4xl font-extrabold text-white mb-20 text-center tracking-tight">Competency Overview</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {categories.map((category, idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card variant="solid" className="h-full border-t border-white/5 group hover:border-blue-500/30 transition-all duration-500">
                  <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <span className="w-1.5 h-6 bg-cyan-500 rounded-full"></span>
                    {category}
                  </h3>
                  <div className="space-y-6">
                    {skillsData[category].map((skill) => (
                      <div key={skill.name} className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 font-medium tracking-wide">{skill.name}</span>
                          <span className="text-slate-500 text-xs font-bold">{skill.level}%</span>
                        </div>
                        <div className="flex gap-1.5">
                          {[...Array(10)].map((_, i) => (
                            <div
                              key={i}
                              className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${i < Math.ceil(skill.level / 10)
                                ? 'bg-gradient-to-r from-blue-600 to-cyan-400'
                                : 'bg-white/5'
                                }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Proficiency Legend */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <div className="bg-slate-900 border border-white/5 p-12 rounded-[32px] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.05),transparent)]"></div>
            <h3 className="text-2xl font-bold text-white mb-10 relative z-10 uppercase tracking-widest text-slate-400">Mastery Calibration</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm relative z-10">
              {[
                { level: 'Foundational', range: '0-25%', color: 'from-slate-700 to-slate-600' },
                { level: 'Operational', range: '26-50%', color: 'from-blue-800 to-blue-700' },
                { level: 'Advanced', range: '51-75%', color: 'from-blue-600 to-blue-500' },
                { level: 'Expert', range: '76-100%', color: 'from-blue-500 to-cyan-400' },
              ].map((item) => (
                <div key={item.level} className="flex flex-col items-center gap-3">
                  <div className={`w-12 h-1 bg-gradient-to-r ${item.color} rounded-full`}></div>
                  <p className="font-black text-white uppercase tracking-wider">{item.level}</p>
                  <p className="text-slate-500 font-bold">{item.range}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
