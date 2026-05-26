'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import MagnetButton from '../MagnetButton';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { scrollY } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Parallax effect
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    // GSAP timeline for entrance
    const tl = gsap.timeline({ defaults: { duration: 0.8, ease: 'power2.out' } });

    tl.from(titleRef.current, {
      opacity: 0,
      y: 50,
      delay: 2.6,
    })
      .from(
        '.hero-subtitle',
        {
          opacity: 0,
          y: 20,
        },
        '-=0.4'
      )
      .from(
        '.hero-button',
        {
          opacity: 0,
          scale: 0.9,
        },
        '-=0.4'
      );
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.section
      ref={containerRef}
      style={{ y, opacity }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-4"
    >
      {/* Advanced Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated aurora-like background */}
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full animate-breathe"
          style={{
            background: 'radial-gradient(circle, rgba(0, 217, 255, 0.15) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full animate-breathe"
          style={{
            background: 'radial-gradient(circle, rgba(131, 56, 236, 0.15) 0%, transparent 70%)',
            animationDelay: '1s',
          }}
        />

        {/* Dynamic grid with animation */}
        <motion.div
          animate={{
            backgroundPosition: ['0px 0px', '100px 100px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(0, 217, 255, 0.05) 25%, rgba(0, 217, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 217, 255, 0.05) 75%, rgba(0, 217, 255, 0.05) 76%, transparent 77%, transparent),
                           linear-gradient(90deg, transparent 24%, rgba(0, 217, 255, 0.05) 25%, rgba(0, 217, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 217, 255, 0.05) 75%, rgba(0, 217, 255, 0.05) 76%, transparent 77%, transparent)`,
            backgroundSize: '100px 100px',
          }}
        />

        {/* Floating cards with enhanced effects */}
        <motion.div
          className="absolute -left-20 -top-10 opacity-0 hidden lg:block"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 0.4, x: 0, y: [0, -20, 0] }}
          transition={{ duration: 0.8, delay: 2.8, y: { duration: 4, repeat: Infinity } }}
        >
          <div className="glass-morphism-dark p-4 rounded-lg font-mono text-xs text-neon-cyan backdrop-premium glow-md">
            <div>const innovation = true;</div>
            <div className="text-neon-pink">→ Building the future</div>
          </div>
        </motion.div>

        <motion.div
          className="absolute -right-20 -bottom-20 opacity-0 hidden lg:block"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 0.4, x: 0, y: [0, 20, 0] }}
          transition={{ duration: 0.8, delay: 2.9, y: { duration: 5, repeat: Infinity, delay: 0.5 } }}
        >
          <div className="glass-morphism-dark p-4 rounded-lg font-mono text-xs text-neon-purple backdrop-premium glow-purple">
            <div>function create() {'{}'}</div>
            <div className="text-neon-cyan">→ Premium experiences</div>
          </div>
        </motion.div>

        {/* Cursor-tracking light effect */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            left: mousePos.x - 150,
            top: mousePos.y - 150,
            width: 300,
            height: 300,
          }}
          animate={{
            left: mousePos.x - 150,
            top: mousePos.y - 150,
          }}
          transition={{ type: 'spring', damping: 30, mass: 0.5 }}
        >
          <div
            className="w-full h-full rounded-full opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(0, 217, 255, 0.3) 0%, transparent 70%)',
              filter: 'blur(40px)',
              mixBlendMode: 'screen',
            }}
          />
        </motion.div>
      </div>

      <motion.div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="text-neon-cyan font-mono text-sm mb-6 tracking-widest text-glow-sm"
        >
          {'> Welcome to the future'}
        </motion.p>

        {/* Main Title with advanced animation */}
        <motion.h1
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight animate-liquid Gradient"
          style={{
            background: 'linear-gradient(135deg, #00d9ff, #ff006e, #8338ec, #00d9ff)',
            backgroundSize: '300% 300%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Alex Rivera
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="hero-subtitle text-xl md:text-2xl text-text-secondary mb-8 max-w-2xl mx-auto text-glow-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 0.8 }}
        >
          Senior Full-Stack Engineer & Creative Developer
        </motion.p>

        {/* Description */}
        <motion.p
          className="text-text-secondary text-lg mb-12 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.3, duration: 0.8 }}
        >
          Building immersive digital experiences at the intersection of code and art. Specialized in high-performance web applications with cinematic interfaces.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.4, duration: 0.8 }}
        >
          <MagnetButton href="#projects" variant="primary">
            View My Work
          </MagnetButton>
          <MagnetButton href="#contact" variant="secondary">
            Get In Touch
          </MagnetButton>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center"
        >
          <div className="text-neon-cyan/50">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
