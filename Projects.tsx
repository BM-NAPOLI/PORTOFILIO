'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../portfolio.config';
import { ExternalLink, Github } from 'lucide-react';
import MagnetButton from '../MagnetButton';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const categories = ['all', 'React', 'Three.js', 'Node.js', 'TypeScript'];

  const filteredProjects = filter === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.tags.includes(filter));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="projects" className="relative space-section overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl animate-breathe" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-neon-cyan font-mono text-sm tracking-widest mb-4 text-glow-sm">{'// Featured Projects'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Immersive <span className="gradient-text">Experiences</span>
          </h2>

          {/* Filter buttons with enhanced interactions */}
          <motion.div className="flex flex-wrap gap-3" variants={containerVariants} initial="hidden" animate="visible">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 capitalize ${
                  filter === cat
                    ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-primary neon-glow'
                    : 'border border-neon-cyan/30 text-text-secondary hover:border-neon-cyan hover:text-neon-cyan'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative cursor-pointer h-full"
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -15 }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
                  className="glass-morphism-dark rounded-xl overflow-hidden neon-border h-full flex flex-col backdrop-premium"
                >
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden bg-dark-secondary">
                    <motion.div
                      className="absolute inset-0"
                      animate={{ scale: hoveredId === project.id ? 1.1 : 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    {/* Overlay gradient */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-gradient-to-t from-dark-primary/80 to-transparent"
                    />

                    {/* Featured badge */}
                    {project.featured && (
                      <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-primary text-xs font-bold rounded-full glow-md">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-text-secondary text-sm mb-4 flex-1 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.slice(0, 3).map((tag) => (
                        <motion.span
                          key={tag}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs border border-neon-cyan/30 hover:border-neon-cyan hover:bg-neon-cyan/20 transition-all duration-300"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      <motion.a
                        href={project.liveUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-cyan/10 text-neon-cyan hover:bg-neon-cyan/20 hover:glow-sm transition-all duration-300 text-sm font-medium flex-1 justify-center"
                      >
                        <ExternalLink size={16} />
                        Live
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-neon-cyan/30 text-neon-cyan hover:border-neon-cyan hover:bg-neon-cyan/5 transition-all duration-300 text-sm font-medium flex-1 justify-center"
                      >
                        <Github size={16} />
                        Code
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
