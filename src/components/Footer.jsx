import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: FaEnvelope, href: 'mailto:spencer@example.com', label: 'Email' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-white/5 text-slate-300 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-blue-600/5 blur-[100px] -z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-xl">SM</span>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">Spencer</span>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Advancing industrial chemistry through precision, innovation, and sustainable practices.
            </p>
          </motion.div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-2">
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Explore</h4>
              <ul className="space-y-4 text-slate-400">
                {['/', '/about', '/projects', '/skills'].map(path => (
                  <li key={path}>
                    <a href={path} className="hover:text-blue-400 transition-colors duration-300 flex items-center gap-2 group">
                      <span className="w-0 group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>
                      {path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Connect</h4>
              <ul className="space-y-4 text-slate-400">
                {['/contact', '/services', '/research', '/gallery'].map(path => (
                  <li key={path}>
                    <a href={path} className="hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group">
                      <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-500 transition-all duration-300"></span>
                      {path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Get In Touch</h4>
            <div className="flex gap-4 mb-8">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                  title={label}
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </div>
            <p className="text-slate-500 text-sm italic">
              Based in Nairobi, Kenya. <br /> Available for global remote consultations.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © {currentYear} <span className="text-slate-300 font-medium">Spencer Mwenda</span>. Crafted with precision for scientific impact.
          </p>
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-blue-400 transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors duration-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
