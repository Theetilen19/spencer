import React from 'react';
import { motion } from 'framer-motion';

const SkillBar = ({ name, level, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="mb-6"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-800">{name}</span>
        <span className="text-sm font-bold text-blue-600">{level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: delay + 0.2 }}
          className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"
        />
      </div>
    </motion.div>
  );
};

export default SkillBar;
