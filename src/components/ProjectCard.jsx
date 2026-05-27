import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';
import Button from './Button';

const ProjectCard = ({ project, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <Card variant="glass" hover={true}>
        <div className="overflow-hidden rounded-lg mb-4 h-48">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="mb-4">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-3">
            {project.category}
          </span>
          <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
          <p className="text-gray-600 text-sm mb-3">{project.description}</p>
          
          <div className="mb-4">
            <p className="text-xs text-gray-500 mb-2"><strong>Objective:</strong> {project.objective}</p>
            <p className="text-xs text-gray-500 mb-3"><strong>Results:</strong> {project.result}</p>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map((tech, idx) => (
              <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            <Button label="Details" variant="primary" size="sm" className="flex-1" />
            <Button label="GitHub" variant="secondary" size="sm" className="flex-1" />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default ProjectCard;
