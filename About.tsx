"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../portfolio.config";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center py-20 px-4 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -right-40 w-80 h-80 border border-neon-cyan/10 rounded-full"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-neon-cyan font-mono text-sm tracking-widest mb-4">
            {"// About Me"}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Crafting{" "}
            <span className="gradient-text">Premium Digital Experiences</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-text-secondary leading-relaxed">
              {portfolioData.description}
            </p>

            <p className="text-text-secondary leading-relaxed">
              With 5+ years of experience in full-stack development and creative
              design, I've worked with companies ranging from startups to
              Fortune 500s. My focus is on creating web experiences that aren't
              just functional, but truly memorable.
            </p>

            <p className="text-text-secondary leading-relaxed">
              I believe in pushing the boundaries of what's possible on the web.
              Whether it's implementing complex 3D visualizations or crafting
              pixel-perfect interfaces, I'm passionate about excellence in every
              detail.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
              className="pt-8 flex gap-6"
            >
              <div className="text-center">
                <p className="text-3xl font-bold gradient-text">50+</p>
                <p className="text-text-secondary text-sm">
                  Projects Completed
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold gradient-text">100+</p>
                <p className="text-text-secondary text-sm">Happy Clients</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold gradient-text">5+</p>
                <p className="text-text-secondary text-sm">Years Experience</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="glass-morphism-dark p-8 rounded-2xl"
            >
              <div className="bg-dark-primary/50 rounded-lg p-6 font-mono text-sm text-neon-cyan space-y-4">
                <div>{"<Profile />"}</div>
                <div className="text-neon-pink">const skills = [</div>
                <div className="ml-4">
                  {portfolioData.skills.map((skill, i) => (
                    <div key={i} className="text-text-secondary">
                      "{skill.category}": ["{skill.items[0]}", "..."]
                    </div>
                  ))}
                </div>
                <div className="text-neon-pink">];</div>
                <div>{`export default Profile;`}</div>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -top-8 -right-8 w-32 h-32 border border-neon-purple/20 rounded-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
