import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import { certificationsData } from '../data/portfolio';
import { staggerContainer, staggerItem } from '../animations/variants';

const Research = () => {
  return (
    <div className="min-h-screen py-32 px-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Inquiry & Accreditation"
          subtitle="A summary of academic research directions and professional certifications"
        />

        {/* Research Interests */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-4xl font-extrabold text-white mb-16 text-center tracking-tight">Active Research Domains</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Environmental Chemistry', description: 'Remediation of pollutants and water quality assessment.' },
              { title: 'Analytical Techniques', description: 'Optimization of spectroscopy and chromatography.' },
              { title: 'Industrial Processes', description: 'Efficiency in manufacturing and waste treatment.' },
              { title: 'Laboratory Automation', description: 'Data management and automated sensing systems.' },
              { title: 'Chemical Safety', description: 'Advanced protocols and hazard analysis (ISO).' },
              { title: 'Data Analysis', description: 'Statistical modelling of experimental outcomes.' }
            ].map((interest, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card variant="glass" className="h-full border-t border-white/5 hover:border-blue-500/50 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    {interest.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">{interest.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Academic Papers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-4xl font-extrabold text-white mb-16 text-center tracking-tight">Scholarly Contributions</h2>

          <div className="space-y-6">
            {[
              { title: 'Water Quality Assessment in Urban Areas', year: '2023', type: 'Research Project', status: 'Published' },
              { title: 'Advanced Analytical Techniques for Chemical Composition', year: '2023', type: 'Academic Paper', status: 'Submitted' },
              { title: 'Industrial Waste Treatment Optimization', year: '2024', type: 'Thesis Project', status: 'In Progress' }
            ].map((paper, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card variant="solid" className="hover:border-cyan-500/30 transition-all duration-500">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{paper.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm font-bold uppercase tracking-widest text-slate-500">
                        <span className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-md">📅 {paper.year}</span>
                        <span className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-md">📝 {paper.type}</span>
                      </div>
                    </div>
                    <span className={`px-6 py-2 rounded-xl font-black text-xs uppercase tracking-tighter shadow-lg ${paper.status === 'Published'
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : paper.status === 'Submitted'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}>
                      {paper.status}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-4xl font-extrabold text-white mb-16 text-center tracking-tight">Verified Qualifications</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certificationsData.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card variant="glass-dark" className="h-full group hover:shadow-[0_0_40px_rgba(37,99,235,0.1)] transition-all duration-500">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-black text-white group-hover:text-blue-400 transition-colors">{cert.title}</h3>
                      <p className="text-slate-500 font-bold tracking-widest uppercase text-xs mt-2">{cert.issuer}</p>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter border ${cert.type === 'Degree'
                      ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      }`}>
                      {cert.type}
                    </span>
                  </div>
                  <p className="text-slate-400 mb-8 leading-relaxed text-lg">{cert.description}</p>
                  <p className="text-sm font-bold text-cyan-400/80 tracking-widest bg-cyan-500/5 inline-block px-4 py-2 rounded-lg">CALIBRATED: {cert.date}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Workshops */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-extrabold text-white mb-16 text-center tracking-tight">Scientific Gatherings</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'Annual Chemistry Conference 2023', date: 'June 2023', icon: '🎓' },
              { name: 'Advanced Analytical Techniques Workshop', date: 'May 2023', icon: '🔬' },
              { name: 'Laboratory Safety Seminar', date: 'April 2023', icon: '⚠️' },
              { name: 'Industrial Chemistry Symposium', date: 'March 2023', icon: '🏭' },
            ].map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card variant="solid" className="py-4 hover:bg-white/5 transition-colors group">
                  <div className="flex justify-between items-center px-2">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl filter grayscale group-hover:grayscale-0 transition-all">{event.icon}</span>
                      <h3 className="font-bold text-slate-300 group-hover:text-white transition-colors">{event.name}</h3>
                    </div>
                    <span className="text-xs font-black text-slate-500 uppercase tracking-tighter">{event.date}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Research;
