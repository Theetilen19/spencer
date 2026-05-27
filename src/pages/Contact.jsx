import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import Card from '../components/Card';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import FAQItem from '../components/FAQItem';
import { faqData } from '../data/portfolio';
import { staggerContainer, staggerItem } from '../animations/variants';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! In a production environment, this would be sent to the backend.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen py-32 px-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-cyan-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Establish Contact"
          subtitle="Initiate scholarly collaboration, professional inquiry, or technical consultation"
        />

        {/* Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card variant="glass" className="p-10 border-t border-white/5">
              <h3 className="text-3xl font-black text-white mb-10 tracking-tight italic">Direct Inquiry</h3>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 group-focus-within:text-blue-400 transition-colors">Scientific Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-900/50 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-700"
                      placeholder="Researcher ID / Name"
                    />
                  </div>
                  <div className="relative group">
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 group-focus-within:text-blue-400 transition-colors">Digital Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-900/50 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-700"
                      placeholder="email@institution.edu"
                    />
                  </div>
                </div>
                <div className="relative group">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 group-focus-within:text-blue-400 transition-colors">Subject of Analysis</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-900/50 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-700"
                    placeholder="Consultation Scope"
                  />
                </div>
                <div className="relative group">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 group-focus-within:text-blue-400 transition-colors">Data / Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full bg-slate-900/50 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-700 resize-none"
                    placeholder="Detailed inquiry specifications..."
                  />
                </div>
                <Button
                  label="Transmit Inquiry"
                  variant="primary"
                  size="lg"
                  className="w-full font-black uppercase tracking-widest text-sm py-5"
                  onClick={handleSubmit}
                />
              </form>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <div className="flex flex-col justify-between py-4">
            <div className="space-y-8">
              {[
                { icon: FaEnvelope, title: 'Network Hub', content: 'spencer@institution.com', link: 'mailto:spencer@institution.com' },
                { icon: FaPhone, title: 'Direct Resonance', content: '+254 (0) XXX XXX XXX', link: 'tel:+254000000000' },
                { icon: FaMapMarkerAlt, title: 'Spatial Coordinates', content: 'Nairobi, Kenya', link: '#' },
              ].map((contact, idx) => {
                const Icon = contact.icon;
                return (
                  <motion.a
                    key={idx}
                    href={contact.link}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group flex items-center gap-8 p-8 bg-white/5 rounded-[32px] border border-white/5 hover:border-blue-500/30 transition-all duration-500"
                  >
                    <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-xl">
                      <Icon size={28} />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] mb-1">{contact.title}</h4>
                      <p className="text-xl font-bold text-white tracking-tight">{contact.content}</p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 p-10 bg-gradient-to-br from-blue-600/10 to-cyan-500/10 rounded-[32px] border border-blue-500/20"
            >
              <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.25em] mb-8 text-center">Social Synchronization</h4>
              <div className="flex justify-center gap-6">
                {[
                  { icon: FaGithub, href: 'https://github.com' },
                  { icon: FaLinkedin, href: 'https://linkedin.com' },
                  { icon: FaTwitter, href: 'https://twitter.com' },
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.1 }}
                    className="w-16 h-16 bg-slate-950 rounded-2xl flex items-center justify-center text-white border border-white/5 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all"
                  >
                    <social.icon size={26} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Improved FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Technical Axioms & FAQ</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-transparent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqData.map((item, idx) => (
              <FAQItem key={idx} item={item} idx={idx} delay={idx * 0.05} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
