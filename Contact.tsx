'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Send, CheckCircle } from 'lucide-react';
import { portfolioData } from './portfolio.config';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 3000);
  };

  const socialLinks = [
    { icon: Mail, href: `mailto:${portfolioData.email}`, label: 'Email', color: '#ff006e' },
    { icon: Github, href: portfolioData.github, label: 'GitHub', color: '#00d9ff' },
    { icon: Linkedin, href: portfolioData.linkedin, label: 'LinkedIn', color: '#8338ec' },
    { icon: Twitter, href: portfolioData.twitter, label: 'Twitter', color: '#00d9ff' },
  ];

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
    <section id="contact" className="relative py-32 px-4 overflow-hidden">
      {/* Animated background gradients */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-neon-cyan/5 to-neon-purple/5 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-neon-pink/5 to-neon-cyan/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.p
            className="text-neon-cyan font-mono text-sm tracking-widest mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {"// connect.online()"}
          </motion.p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Let's Create Something{' '}
            <motion.span
              className="inline-block gradient-text"
              animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Extraordinary
            </motion.span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            Got a project brewing or just want to explore the intersection of code and creativity? Let's talk.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 mb-16"
        >
          {/* Email Card */}
          <motion.div
            variants={itemVariants}
            className="group relative"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {/* Glass morphism card */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-cyan/10 via-dark-secondary/50 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-all duration-300 blur-xl" />
            <div className="relative p-8 rounded-2xl border border-neon-cyan/20 bg-dark-secondary/40 backdrop-blur-md overflow-hidden group-hover:border-neon-cyan/40 transition-all duration-300">
              {/* Animated border glow */}
              <motion.div
                className="absolute inset-0 pointer-events-none rounded-2xl"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-cyan/0 via-neon-cyan/10 to-neon-cyan/0" />
              </motion.div>

              <div className="relative z-10">
                <motion.div
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-blue mb-4 flex items-center justify-center"
                  animate={{ boxShadow: ['0 0 20px rgba(0, 217, 255, 0.5)', '0 0 40px rgba(0, 217, 255, 0.3)'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Mail size={24} className="text-dark-primary" />
                </motion.div>
                <h3 className="text-xl font-bold text-neon-cyan mb-2">Email</h3>
                <p className="text-text-secondary mb-6">Direct communication for serious inquiries</p>
                <motion.a
                  href={`mailto:${portfolioData.email}`}
                  className="inline-flex items-center gap-2 text-neon-cyan hover:text-neon-cyan font-mono text-sm"
                  whileHover={{ x: 4 }}
                >
                  {portfolioData.email}
                  <Send size={16} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Quick Response Card */}
          <motion.div
            variants={itemVariants}
            className="group relative"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-purple/10 via-dark-secondary/50 to-neon-cyan/10 opacity-0 group-hover:opacity-100 transition-all duration-300 blur-xl" />
            <div className="relative p-8 rounded-2xl border border-neon-purple/20 bg-dark-secondary/40 backdrop-blur-md overflow-hidden group-hover:border-neon-purple/40 transition-all duration-300">
              <motion.div
                className="absolute inset-0 pointer-events-none rounded-2xl"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-purple/0 via-neon-purple/10 to-neon-purple/0" />
              </motion.div>

              <div className="relative z-10">
                <motion.div
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-purple to-neon-pink mb-4 flex items-center justify-center"
                  animate={{ boxShadow: ['0 0 20px rgba(131, 56, 236, 0.5)', '0 0 40px rgba(131, 56, 236, 0.3)'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Send size={24} className="text-dark-primary" />
                </motion.div>
                <h3 className="text-xl font-bold text-neon-purple mb-2">Quick Message</h3>
                <p className="text-text-secondary mb-6">Send a message and I'll respond within 24 hours</p>
                <motion.button
                  whileHover={{ x: 4 }}
                  className="inline-flex items-center gap-2 text-neon-purple hover:text-neon-pink font-mono text-sm"
                >
                  Send a message
                  <Send size={16} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="group relative mb-16"
        >
          {/* Gradient glow background */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-neon-cyan/20 via-neon-purple/20 to-neon-cyan/20 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-2xl" />

          <div className="relative p-10 md:p-12 rounded-2xl border border-neon-cyan/30 bg-dark-secondary/50 backdrop-blur-md overflow-hidden group-hover:border-neon-cyan/50 transition-all duration-300">
            {/* Animated top border */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.6, repeat: 2 }}
                >
                  <CheckCircle size={64} className="text-neon-cyan mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold text-neon-cyan mb-2">Message Received!</h3>
                <p className="text-text-secondary">Thanks for reaching out. I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-text-secondary text-sm font-medium mb-3">Your Email</label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-6 py-4 rounded-xl bg-dark-primary/50 border border-neon-cyan/20 text-text-primary placeholder-text-secondary/50 focus:border-neon-cyan/50 focus:outline-none focus:ring-2 focus:ring-neon-cyan/20 transition-all duration-300 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-text-secondary text-sm font-medium mb-3">Message</label>
                  <motion.textarea
                    whileFocus={{ scale: 1.02 }}
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-6 py-4 rounded-xl bg-dark-primary/50 border border-neon-cyan/20 text-text-primary placeholder-text-secondary/50 focus:border-neon-cyan/50 focus:outline-none focus:ring-2 focus:ring-neon-cyan/20 transition-all duration-300 font-mono resize-none"
                  />
                </div>

                {/* Magnetic Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full relative px-8 py-4 rounded-lg font-semibold transition-all duration-300 overflow-hidden group cursor-pointer bg-gradient-to-r from-neon-cyan to-neon-blue text-dark-primary hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] active:scale-95"
                  >
                    <span className="relative z-10">Send Message</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-text-secondary mb-8 font-medium">Connect with me on social platforms</p>
          <motion.div
            className="flex justify-center gap-6 flex-wrap"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                className="group relative"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute -inset-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 blur-lg"
                  style={{ backgroundColor: `${social.color}30` }}
                />

                {/* Icon container */}
                <motion.div
                  className="relative w-14 h-14 rounded-full border border-neon-cyan/30 bg-dark-secondary/60 backdrop-blur-md flex items-center justify-center text-neon-cyan group-hover:border-neon-cyan/60 transition-all duration-300 overflow-hidden"
                  whileHover={{
                    textShadow: `0 0 10px ${social.color}`,
                  }}
                >
                  {/* Background gradient on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-br opacity-0 group-hover:opacity-20 transition-all duration-300"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${social.color}, transparent)`,
                    }}
                  />
                  <social.icon size={22} className="relative z-10" />
                </motion.div>

                {/* Label */}
                <motion.span
                  className="absolute top-full mt-3 text-xs font-mono text-text-secondary whitespace-nowrap"
                  initial={{ opacity: 0, y: -5 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {social.label}
                </motion.span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom gradient line */}
        <motion.div
          className="mt-16 h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>
    </section>
  );
}
