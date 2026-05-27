import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import TestimonialCard from '../components/TestimonialCard';
import { testimonials } from '../data/portfolio';
import { staggerContainer, staggerItem } from '../animations/variants';

const Home = () => {
  return (
    <div className="overflow-hidden bg-slate-950">
      {/* Hero Section */}
      <section className="min-h-[calc(100vh-80px)] flex items-center justify-center relative overflow-hidden px-4">
        {/* Rich Animated Background */}
        <div className="absolute inset-0 z-0">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear', delay: 2 }}
            className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/20 rounded-full blur-[120px]"
          />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 brightness-100"></div>
        </div>

        {/* Hero Content */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-5xl mx-auto text-center z-10"
        >
          {/* Profile Image */}
          <motion.div
            variants={staggerItem}
            className="mb-10"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-40 h-40 md:w-48 md:h-48 mx-auto relative group"
            >
              <div className="absolute inset-0 bg-blue-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <img
                src="https://i.pravatar.cc/300?img=33"
                alt="Spencer Mwenda"
                className="w-full h-full rounded-3xl shadow-2xl border-2 border-white/10 relative z-10 object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </motion.div>
          </motion.div>

          {/* Name and Title */}
          <motion.div variants={staggerItem} className="mb-8">
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
              <span className="block text-white">Spencer</span>
              <span className="block gradient-text">Mwenda</span>
            </h1>
            <h2 className="text-2xl md:text-4xl font-semibold text-slate-300 mb-4">
              Industrial Chemistry Graduate
            </h2>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={staggerItem}
            className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Passionate about <span className="text-blue-400 font-medium">scientific research</span>, laboratory analysis, and chemical innovation. Specializing in analytical techniques, quality control, and environmental chemistry solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap justify-center gap-6 mb-16"
          >
            <Button
              label="Explore Work"
              variant="primary"
              size="lg"
              icon={FaArrowRight}
              onClick={() => window.location.href = '/projects'}
            />
            <Button
              label="Download Resume"
              variant="secondary"
              size="lg"
              icon={FaDownload}
              onClick={() => alert('Download functionality would be here.')}
            />
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={staggerItem}
            className="flex justify-center gap-8"
          >
            {[
              { icon: FaGithub, href: 'https://github.com', title: 'GitHub' },
              { icon: FaLinkedin, href: 'https://linkedin.com', title: 'LinkedIn' },
              { icon: FaEnvelope, href: 'mailto:spencer@example.com', title: 'Email' }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 border border-white/10 transition-all duration-300"
                title={social.title}
              >
                <social.icon size={26} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:flex"
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Scroll</span>
            <div className="w-1 h-12 bg-gradient-to-b from-blue-500 to-transparent rounded-full opacity-50"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            variants={staggerContainer}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
          >
            <StatCard number={4} label="Projects" delay={0} />
            <StatCard number={4} label="Certifications" delay={0.1} />
            <StatCard number={6} label="Interests" delay={0.2} />
            <StatCard number={100} label="Success" delay={0.3} />
          </motion.div>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="py-32 px-4 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Core Expertise"
            subtitle="Bridging theoretical knowledge with practical laboratory applications"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Laboratory Analysis', skills: ['Sample Preparation', 'Quality Control', 'Equipment Operation'] },
              { title: 'Analytical Techniques', skills: ['Spectroscopy', 'Chromatography', 'Titration'] },
              { title: 'Research & Data', skills: ['Documentation', 'Statistical Analysis', 'Report Writing'] },
            ].map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
              >
                <Card variant="glass" className="h-full border-t-4 border-t-blue-500">
                  <h3 className="text-2xl font-bold text-white mb-6">{category.title}</h3>
                  <ul className="space-y-4">
                    {category.skills.map((skill, i) => (
                      <li key={i} className="flex items-center gap-3 group">
                        <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-150 transition-transform duration-300" />
                        <span className="text-slate-400 group-hover:text-slate-200 transition-colors duration-300">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-16"
          >
            <Button
              label="Explore Full Skillset"
              variant="primary"
              size="lg"
              icon={FaArrowRight}
              onClick={() => window.location.href = '/skills'}
            />
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 blur-[150px] -z-10"></div>
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Voices of Impact"
            subtitle="Feedback from academic and professional collaborators"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} delay={idx * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative p-12 md:p-20 rounded-[40px] overflow-hidden bg-slate-900 border border-white/10 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px]"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-600/10 blur-[100px]"></div>

            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 relative z-10 leading-tight">
              Let's Advance <br /> <span className="gradient-text">Scientific Frontiers</span>
            </h2>
            <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto relative z-10">
              Open for research projects, consultation opportunities, and professional collaborations in the field of industrial chemistry.
            </p>
            <div className="flex flex-wrap justify-center gap-6 relative z-10">
              <Button
                label="Start a Conversation"
                variant="primary"
                size="lg"
                onClick={() => window.location.href = '/contact'}
              />
              <Button
                label="Learn More About Me"
                variant="secondary"
                size="lg"
                onClick={() => window.location.href = '/about'}
              />
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
