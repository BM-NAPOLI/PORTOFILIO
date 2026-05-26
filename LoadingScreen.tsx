"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center bg-dark-primary z-50"
    >
      <div className="relative">
        {/* Rotating border */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 border-2 border-transparent border-t-neon-cyan border-r-neon-purple rounded-full"
        />

        {/* Center pulse */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full blur-xl opacity-40" />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <p className="text-neon-cyan font-mono text-sm">INITIALIZING</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
