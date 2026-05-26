'use client';

import { useEffect, useRef } from 'react';

export default function NoiseOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();

    // Generate noise
    const generateNoise = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const noise = Math.random() * 255;
        data[i] = noise;
        data[i + 1] = noise;
        data[i + 2] = noise;
        data[i + 3] = 10; // Very subtle opacity
      }

      ctx.putImageData(imageData, 0, 0);
    };

    generateNoise();

    const handleResize = () => {
      setCanvasSize();
      generateNoise();
    };

    window.addEventListener('resize', handleResize);

    // Subtle animation
    let frameCount = 0;
    const animateNoise = () => {
      frameCount++;
      if (frameCount % 5 === 0) {
        generateNoise();
      }
      requestAnimationFrame(animateNoise);
    };
    animateNoise();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none mix-blend-overlay opacity-10"
      style={{ zIndex: 2 }}
    />
  );
}
