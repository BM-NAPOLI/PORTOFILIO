"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-neon-cyan/10 bg-dark-primary/50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-2xl font-bold gradient-text mb-4">AR</div>
            <p className="text-text-secondary text-sm">
              Building immersive digital experiences with cutting-edge
              technology and creative vision.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-neon-cyan font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["About", "Projects", "Experience", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-text-secondary hover:text-neon-cyan transition-colors duration-300 text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-neon-cyan font-semibold mb-4">Connect</h3>
            <ul className="space-y-2">
              {["GitHub", "LinkedIn", "Twitter", "Email"].map((social) => (
                <li key={social}>
                  <a
                    href="#"
                    className="text-text-secondary hover:text-neon-cyan transition-colors duration-300 text-sm"
                  >
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent mb-8" />

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center text-sm text-text-secondary"
        >
          <p>© {currentYear} Alex Rivera. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a
              href="#"
              className="hover:text-neon-cyan transition-colors duration-300"
            >
              Privacy
            </a>
            <a
              href="#"
              className="hover:text-neon-cyan transition-colors duration-300"
            >
              Terms
            </a>
            <a
              href="#"
              className="hover:text-neon-cyan transition-colors duration-300"
            >
              Sitemap
            </a>
          </div>
        </motion.div>

        {/* Floating Accent */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-0 right-1/4 w-1 h-1 bg-neon-cyan rounded-full opacity-50"
        />
      </div>
    </footer>
  );
}
