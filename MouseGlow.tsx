"use client";

import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="fixed pointer-events-none w-96 h-96 rounded-full opacity-30 mix-blend-screen blur-3xl transition-all duration-300"
      style={{
        background:
          "radial-gradient(circle, rgba(0, 217, 255, 0.3) 0%, transparent 70%)",
        left: `${position.x - 192}px`,
        top: `${position.y - 192}px`,
      }}
    />
  );
}
