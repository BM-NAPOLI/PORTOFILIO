'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface MagnetButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export default function MagnetButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
}: MagnetButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isHovered) return;

      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;

      const distance = Math.sqrt(distX * distX + distY * distY);
      const maxDistance = 100;

      if (distance < maxDistance) {
        const force = (1 - distance / maxDistance) * 15;
        const angle = Math.atan2(distY, distX);

        button.style.transform = `translate(${Math.cos(angle + Math.PI) * force}px, ${
          Math.sin(angle + Math.PI) * force
        }px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHovered]);

  const baseClasses = `
    relative px-8 py-4 rounded-lg font-semibold transition-all duration-300
    overflow-hidden group cursor-pointer
  `;

  const primaryClasses = `
    ${baseClasses}
    bg-gradient-to-r from-neon-cyan to-neon-blue text-dark-primary
    hover:shadow-[0_0_40px_rgba(0,217,255,0.6)]
    active:scale-95
  `;

  const secondaryClasses = `
    ${baseClasses}
    border-2 border-neon-cyan text-neon-cyan
    hover:bg-neon-cyan/10 hover:border-neon-pink hover:text-neon-pink
    active:scale-95
  `;

  const finalClasses = variant === 'primary' ? primaryClasses : secondaryClasses;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={buttonRef as any}
        href={href}
        className={`${finalClasses} ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          if (buttonRef.current) {
            buttonRef.current.style.transform = '';
          }
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={buttonRef as any}
      onClick={onClick}
      className={`${finalClasses} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        if (buttonRef.current) {
          buttonRef.current.style.transform = '';
        }
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {content}
    </motion.button>
  );
}
