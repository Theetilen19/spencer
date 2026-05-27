import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { galleryImages } from '../data/portfolio';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="min-h-screen py-32 px-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.03),transparent)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          title="Visual Records"
          subtitle="A glimpse into the laboratory environment, analytical procedures, and scientific documentation"
        />

        {/* Masonry Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {galleryImages.map((image, idx) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`relative overflow-hidden rounded-3xl cursor-pointer group shadow-2xl ${idx % 5 === 0 ? 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto' : 'aspect-square'
                } ${idx % 7 === 0 && idx % 5 !== 0 ? 'md:col-span-2 aspect-video' : ''}`}
              onClick={() => setSelectedImage(image)}
            >
              <div className="absolute inset-0 bg-slate-900 animate-pulse -z-10"></div>
              <motion.img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Complex Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex flex-col justify-end p-8"
              >
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="px-3 py-1 bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-3 inline-block">Observation</span>
                  <p className="text-xl font-black text-white leading-tight mb-2 uppercase tracking-tighter">{image.title}</p>
                  <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                    <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                    Enlarge Observation
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Improved Image Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-[100] flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-16 right-0 w-12 h-12 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center text-white transition-all z-10 font-bold"
              >
                ✕
              </button>

              <div className="relative overflow-hidden rounded-[40px] shadow-[0_0_100px_rgba(37,99,235,0.2)] border border-white/10">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[80vh] object-contain bg-slate-900"
                />
              </div>

              <div className="text-center mt-8">
                <h3 className="text-white text-3xl font-black uppercase tracking-tight mb-2 italic">
                  {selectedImage.title}
                </h3>
                <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Scientific Documentation Record</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
