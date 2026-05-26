"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../portfolio.config";

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -left-40 w-80 h-80 border border-neon-purple/10 rounded-full"
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-neon-cyan font-mono text-sm tracking-widest mb-4">
            {"// Experience"}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Professional <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-8">
          {portfolioData.experience.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline Connector */}
              {index !== portfolioData.experience.length - 1 && (
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: "120px" }}
                  transition={{ delay: index * 0.2 + 0.4, duration: 0.8 }}
                  viewport={{ once: true }}
                  className="absolute left-8 top-20 w-0.5 bg-gradient-to-b from-neon-cyan to-transparent"
                />
              )}

              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: index * 0.2 + 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className="absolute left-2 top-4 w-12 h-12 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple p-0.5"
              >
                <div className="w-full h-full rounded-full bg-dark-primary flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple" />
                </div>
              </motion.div>

              {/* Content */}
              <motion.div
                whileHover={{ x: 10 }}
                className="ml-32 glass-morphism-dark p-6 rounded-xl neon-border group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-neon-cyan group-hover:gradient-text transition-all duration-300">
                      {job.title}
                    </h3>
                    <p className="text-text-secondary">{job.company}</p>
                  </div>
                  <span className="text-sm text-neon-purple font-mono">
                    {job.period}
                  </span>
                </div>

                <p className="text-text-secondary mb-4">{job.description}</p>

                <div className="flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-neon-purple/10 text-neon-purple text-xs border border-neon-purple/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
