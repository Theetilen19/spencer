import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
  children,
  className = '',
  variant = 'glass',
  hover = true,
  delay = 0,
  ...props
}) => {
  const baseClasses = 'rounded-2xl p-6 transition-all duration-300';

  const variants = {
    glass: 'bg-slate-900/40 backdrop-blur-md border border-white/10 shadow-2xl',
    'glass-dark': 'bg-black/60 backdrop-blur-xl border border-white/5 shadow-glass',
    solid: 'bg-slate-900 border border-white/5 shadow-xl',
    gradient: 'bg-gradient-to-br from-blue-900/20 to-slate-900 border border-blue-500/10 shadow-lg',
  };

  const hoverClasses = hover ? 'hover:shadow-card-hover hover:scale-105 hover:-translate-y-2' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`${baseClasses} ${variants[variant]} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
