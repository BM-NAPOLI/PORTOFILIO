"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../portfolio.config";

export default function TechStack() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="tech" className="relative py-20 px-4 overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-neon-purple/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-neon-cyan font-mono text-sm tracking-widest mb-4">
            {"// Tech Stack"}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Technologies & <span className="gradient-text">Tools</span>
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {portfolioData.skills.map((skillGroup, groupIndex) => (
            <motion.div
              key={groupIndex}
              variants={item}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-morphism-dark p-6 rounded-xl neon-border group cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/0 to-neon-purple/0 group-hover:from-neon-cyan/10 group-hover:to-neon-purple/10 transition-all duration-300" />

              <p className="text-neon-cyan font-semibold mb-4 relative z-10">
                {skillGroup.category}
              </p>

              <div className="space-y-3 relative z-10">
                {skillGroup.items.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-2 h-2 bg-neon-pink rounded-full" />
                    <span className="text-text-secondary text-sm">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 glass-morphism-dark p-8 rounded-xl neon-border max-w-2xl"
        >
          <p className="text-neon-cyan font-mono text-sm mb-4">
            {"// Specializations"}
          </p>
          <p className="text-text-secondary">
            Specialized in building high-performance, scalable web applications
            with cutting-edge technologies. Expertise in 3D graphics, real-time
            rendering, complex animations, and performance optimization across
            all platforms.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
