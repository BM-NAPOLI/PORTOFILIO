'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const navRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP timeline for entrance animation
  useEffect(() => {
    if (!tlRef.current) {
      tlRef.current = gsap.timeline();
      tlRef.current
        .from(navRef.current, {
          y: -100,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        }, 'start')
        .from('.nav-link', {
          opacity: 0,
          y: -10,
          stagger: 0.08,
          duration: 0.6,
          ease: 'back.out',
        }, 'start+=0.3');
    }
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Tech', href: '#tech' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Terminal', href: '#terminal' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      ref={navRef}
      className={`fixed w-full z-40 transition-all duration-300 backdrop-blur-lg ${
        scrolled
          ? 'bg-dark-primary/40 border-b border-neon-cyan/20 shadow-2xl shadow-neon-cyan/10'
          : 'bg-transparent border-b border-neon-cyan/0'
      }`}
    >
      {/* Premium glow effect on scroll */}
      {scrolled && (
        <motion.div
          layoutId="nav-glow"
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />
        </motion.div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo with premium hover */}
          <motion.div
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            className="group cursor-pointer relative"
          >
            <div className="absolute -inset-3 bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 blur-lg" />
            <div className="relative text-2xl font-black gradient-text">
              AR
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="nav-link relative px-4 py-2 text-text-secondary hover:text-neon-cyan transition-colors duration-300 group font-medium text-sm tracking-wide"
                whileHover={{
                  textShadow: '0 0 8px rgba(0, 217, 255, 0.5)',
                }}
              >
                {link.name}
                {/* Animated underline with glow */}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-cyan"
                  initial={{ width: '0%' }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-neon-cyan/0 via-neon-cyan/5 to-neon-cyan/0 opacity-0 group-hover:opacity-100 blur-md transition-all duration-300"
                  initial={false}
                />
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button with premium interactions */}
          <motion.button
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative p-2"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 rounded-lg opacity-0 hover:opacity-100 transition-all duration-300 blur-md" />
            <div className="relative text-neon-cyan">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </div>
          </motion.button>
        </div>

        {/* Mobile Menu - Premium floating glass */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            height: isOpen ? 'auto' : 0,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="md:hidden overflow-hidden"
        >
          <motion.div
            className="relative px-4 py-6 space-y-3 bg-gradient-to-b from-dark-secondary/60 via-dark-secondary/40 to-dark-tertiary/30 border-t border-neon-cyan/10 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: isOpen ? 1 : 0 }}
            transition={{ delay: 0.1 }}
          >
            {/* Glass card background */}
            <div className="absolute inset-0 pointer-events-none border border-neon-cyan/5 rounded-b-2xl" />

            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{
                  x: 12,
                  textShadow: '0 0 8px rgba(0, 217, 255, 0.5)',
                }}
                className="relative block px-6 py-3 rounded-xl text-text-secondary hover:text-neon-cyan transition-all duration-300 font-medium group"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-cyan/0 to-neon-cyan/0 group-hover:from-neon-cyan/10 group-hover:to-neon-cyan/5 transition-all duration-300" />
                <span className="relative">{link.name}</span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.nav>
  );
}
