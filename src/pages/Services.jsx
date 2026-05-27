import React from 'react';
import { motion } from 'framer-motion';
import { FaFlask, FaMicroscope, FaChartBar, FaShieldAlt, FaFileAlt, FaIndustry } from 'react-icons/fa';
import Card from '../components/Card';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import { servicesData } from '../data/portfolio';
import { staggerContainer, staggerItem } from '../animations/variants';

const Services = () => {
  const iconMap = {
    FaFlask: FaFlask,
    FaMicroscope: FaMicroscope,
    FaChartBar: FaChartBar,
    FaShieldAlt: FaShieldAlt,
    FaFileAlt: FaFileAlt,
    FaIndustry: FaIndustry,
  };

  return (
    <div className="min-h-screen py-32 px-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          title="Professional Solutions"
          subtitle="Expertise-driven services for laboratory optimization, chemical analysis, and industrial consulting"
        />

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32"
        >
          {servicesData.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || FaFlask;
            return (
              <motion.div
                key={service.id}
                variants={staggerItem}
              >
                <Card variant="glass" className="h-full flex flex-col p-8 group hover:border-blue-500/50 transition-all duration-500">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center text-white mb-8 shadow-[0_0_30px_rgba(37,99,235,0.2)] group-hover:shadow-[0_0_40px_rgba(37,99,235,0.4)] transition-all duration-500">
                    <IconComponent size={36} />
                  </div>

                  <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{service.title}</h3>
                  <p className="text-slate-400 mb-8 flex-grow leading-relaxed text-lg">{service.description}</p>

                  <Button
                    label="Contact for Protocol"
                    variant="primary"
                    size="md"
                    className="w-full font-bold uppercase tracking-widest text-xs"
                    onClick={() => window.location.href = '/contact'}
                  />
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Service Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {[
            {
              title: 'Laboratory Excellence',
              items: ['Setup & Implementation', 'Safety ISO Protocol', 'Workflow Optimization', 'Quality Assurance', 'SOP Documentation'],
            },
            {
              title: 'Research Intelligence',
              items: ['Design Methodology', 'Experimental Planning', 'Data Interpretation', 'Statistical Modelling', 'Scientific Reporting'],
            },
            {
              title: 'Industrial Strategy',
              items: ['Process Optimization', 'Waste Management', 'Regulatory Compliance', 'Quality Control', 'Sustainable Chemistry'],
            },
          ].map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card variant="solid" className="h-full border border-white/5 hover:border-cyan-500/20 transition-all duration-300 p-10">
                <h3 className="text-xl font-bold text-white mb-8 border-b border-white/5 pb-4 uppercase tracking-widest text-slate-400">{service.title}</h3>
                <ul className="space-y-4">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-4 group">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover:scale-150 transition-transform" />
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Pricing/Package Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-4xl font-extrabold text-white mb-20 text-center tracking-tight">Collaboration Frameworks</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Project-Specific',
                description: 'Defined scope research or consulting with specific scientific deliverables.',
                features: ['Targeted Objectives', 'Fixed Timeline', 'Formal Reports', 'Metric Tracking'],
              },
              {
                title: 'Consultancy',
                description: 'Ad-hoc advising for chemistry questions, safety audits, or lab guidance.',
                features: ['Flexible Schedule', 'Expert Opinion', 'Zero Lock-in', 'Rapid Response'],
              },
              {
                title: 'Strategic Retainer',
                description: 'Long-term partnership for ongoing industrial process management.',
                features: ['Priority Support', 'Continuous Audits', 'Monthly Updates', 'Cost Optimization'],
              },
            ].map((model, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card variant="glass-dark" className="h-full border-b-2 border-b-blue-600/30 hover:border-b-blue-500 transition-all duration-500 flex flex-col p-10">
                  <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">{model.title}</h3>
                  <p className="text-slate-500 mb-8 text-sm leading-relaxed font-bold italic">{model.description}</p>
                  <ul className="space-y-4 mb-10 flex-grow">
                    {model.features.map((feature, i) => (
                      <li key={i} className="text-sm text-slate-300 flex items-center gap-3">
                        <span className="w-5 h-5 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center text-[10px] border border-blue-500/20">✔</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    label="Initialize Inquiry"
                    variant="secondary"
                    size="sm"
                    className="w-full font-black py-4"
                    onClick={() => window.location.href = '/contact'}
                  />
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-slate-900 to-black p-16 md:p-24 rounded-[40px] text-center border border-white/5 relative overflow-hidden"
        >
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/10 blur-[124px]"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-600/10 blur-[124px]"></div>

          <h2 className="text-3xl md:text-5xl font-black text-white mb-8 relative z-10 leading-tight">
            Ready to Amplify Your <br /> Scientific Impact?
          </h2>
          <p className="text-slate-400 mb-12 max-w-2xl mx-auto text-lg leading-relaxed relative z-10">
            Fusing precision chemistry with industrial foresight. Let's engineer the future of your laboratory today.
          </p>
          <div className="relative z-10">
            <Button
              label="Schedule Consultation"
              variant="primary"
              size="lg"
              className="px-12 py-5"
              onClick={() => window.location.href = '/contact'}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
