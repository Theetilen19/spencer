import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import Card from './Card';

const TestimonialCard = ({ testimonial, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <Card variant="gradient" hover={true}>
        <div className="mb-4">
          <FaQuoteLeft className="text-blue-400 text-3xl mb-4" />
          <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
        </div>
        
        <div className="flex items-center gap-4 pt-4 border-t border-blue-200">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
            <p className="text-sm text-gray-600">{testimonial.position}</p>
            <p className="text-xs text-gray-500">{testimonial.company}</p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default TestimonialCard;
