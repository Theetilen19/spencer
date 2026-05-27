import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload } from 'react-icons/fa';
import Card from '../components/Card';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import { educationTimeline } from '../data/portfolio';
import { staggerContainer, staggerItem } from '../animations/variants';

const About = () => {
  return (
    <div className="min-h-screen py-32 px-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <SectionHeader
          title="The Researcher"
          subtitle="A dedicated journey through molecular sciences and industrial innovation"
        />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-center">
          {/* Left - Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card variant="glass" className="p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
              <h3 className="text-3xl font-bold text-white mb-8 border-b border-white/5 pb-4">Scientific Philosophy</h3>
              <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
                <p>
                  I am <span className="text-blue-400 font-semibold">Spencer Mwenda</span>, an Industrial Chemistry graduate driven by the pursuit of molecular precision and sustainable chemical solutions.
                </p>
                <p>
                  With expertise honed through rigorous laboratory analysis and advanced research projects, my mission is to bridge the gap between microscopic chemical reactions and macroscopic industrial utility.
                </p>
                <p>
                  Specializing in <span className="text-cyan-400">quality control</span> and analytical methodology, I approach every scientific challenge with a blend of curiosity-driven exploration and data-backed validation.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Right - Image and Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative overflow-hidden rounded-3xl aspect-video md:aspect-square lg:aspect-video shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?w=800&q=80"
                  alt="Laboratory Equipment"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Degree', value: 'BSc Hons' },
                { label: 'Projects', value: '12+ Research' },
                { label: 'Focus', value: 'Industrial' },
                { label: 'Status', value: 'Active' }
              ].map((stat, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-white font-bold text-lg">{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <h2 className="text-4xl font-extrabold text-white mb-16 text-center tracking-tight">Academic Evolution</h2>

          <div className="relative space-y-12 before:content-[''] before:absolute before:left-6 md:before:left-1/2 before:w-0.5 before:h-full before:bg-gradient-to-b before:from-blue-600 before:via-cyan-400 before:to-transparent">
            {educationTimeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row gap-8 items-start md:items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="z-10 bg-slate-950 p-2 ml-1 md:ml-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                    {idx + 1}
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <Card variant="glass" className="hover:border-blue-500/50 transition-colors duration-500">
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                      <h3 className="text-xl font-bold text-white uppercase tracking-wide">{item.title}</h3>
                      <span className="px-3 py-1 bg-blue-600/20 text-blue-400 text-xs font-bold rounded-full border border-blue-500/20">{item.year}</span>
                    </div>
                    <p className="text-slate-400 leading-relaxed text-lg">{item.description}</p>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <div className="mb-32">
          <SectionHeader
            title="Professional Ethics"
            subtitle="The core values that guide my scientific practice"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Scientific Integrity', text: 'Commitment to transparency and rigor.' },
              { title: 'Innovation', text: 'Pushing boundaries in analytical methods.' },
              { title: 'Safety First', text: 'Strict adherence to ISO lab safety protocols.' },
              { title: 'Excellence', text: 'Uncompromising quality in results.' },
              { title: 'Collaboration', text: 'Engaging across disciplines for science.' },
              { title: 'Sustainability', text: 'Exploring eco-friendly chemical processes.' }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <Card variant="glass-dark" className="h-full border-l-2 border-l-cyan-600/30 hover:border-l-cyan-600 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{value.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{value.text}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-900/50 to-slate-900 p-12 md:p-20 rounded-[40px] text-center border border-white/5 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent)]"></div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8 relative z-10">Curious About My Trajectory?</h2>
          <div className="flex flex-wrap justify-center gap-6 relative z-10">
            <Button
              label="Contact for Lab Collaboration"
              variant="primary"
              size="lg"
              onClick={() => window.location.href = '/contact'}
            />
            <Button
              label="Download Documentation"
              variant="secondary"
              size="lg"
              icon={FaDownload}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
