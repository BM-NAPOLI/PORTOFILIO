"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

type TerminalCommand = {
  input: string;
  output: string[];
  timestamp: string;
};

const COMMANDS = {
  help: {
    output: [
      "",
      "Available commands:",
      "  about      - Learn about me",
      "  projects   - See my projects",
      "  skills     - View my skills",
      "  experience - Professional experience",
      "  contact    - Get in touch",
      "  clear      - Clear terminal",
      "  help       - Show this message",
      "",
    ],
  },
  about: {
    output: [
      "",
      "I'm Alex Rivera, a Senior Full-Stack Engineer passionate about building",
      "immersive digital experiences. With 5+ years of experience, I specialize in",
      "modern web technologies and 3D graphics.",
      "",
    ],
  },
  projects: {
    output: [
      "",
      "1. Immersive 3D Dashboard      - Real-time data visualization",
      "2. Futuristic Portfolio Platform - AI-powered personalization",
      "3. Cinematic Video Editor      - Web-based video processing",
      "4. Neural Network Visualizer   - AI model exploration",
      "5. Space Exploration VR        - WebXR experience",
      "6. AI Chat Interface           - GPT-powered chatbot",
      "",
    ],
  },
  skills: {
    output: [
      "",
      "Frontend:    React, Next.js, TypeScript, Tailwind CSS",
      "3D & Motion: Three.js, React Three Fiber, Framer Motion, GSAP",
      "Backend:     Node.js, Express, PostgreSQL, MongoDB",
      "DevOps:      Docker, Kubernetes, GitHub Actions, AWS",
      "",
    ],
  },
  experience: {
    output: [
      "",
      "2022-Present: Senior Full-Stack Engineer - Tech Innovation Studio",
      "2020-2022:    Creative Developer - Digital Design Agency",
      "2019-2020:    Junior Developer - StartUp Hub",
      "",
    ],
  },
  contact: {
    output: [
      "",
      "Email:  ahmilano310@gmail.com",
      "GitHub: github.com",
      "LinkedIn: linkedin.com",
      "Twitter: twitter.com",
      "",
    ],
  },
};

export default function Terminal() {
  const [history, setHistory] = useState<TerminalCommand[]>([
    {
      input: "",
      output: [
        "█████████████████████████████████████████████████████",
        "█  Welcome to Alex's Terminal Console                 █",
        '█  Type "help" to see available commands              █',
        "█████████████████████████████████████████████████████",
        "",
      ],
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState("");
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    let output = ['Command not found. Type "help" for available commands.'];

    if (trimmedCmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    if (trimmedCmd in COMMANDS) {
      output = (COMMANDS as Record<string, { output: string[] }>)[trimmedCmd]
        .output;
    }

    setHistory([
      ...history,
      {
        input: cmd,
        output,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
    setInput("");
  };

  return (
    <section id="terminal" className="relative py-20 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-neon-cyan font-mono text-sm tracking-widest mb-4">
            {"// Interactive Terminal"}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-2">
            Command <span className="gradient-text">Console</span>
          </h2>
          <p className="text-text-secondary">
            Interact with me through the terminal. Type "help" for commands.
          </p>
        </motion.div>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-morphism-dark rounded-xl neon-border overflow-hidden font-mono"
        >
          {/* Terminal Header */}
          <div className="bg-dark-secondary/50 px-4 py-3 border-b border-neon-cyan/10 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-neon-cyan/50" />
            <div className="w-3 h-3 rounded-full bg-neon-pink/50" />
            <div className="w-3 h-3 rounded-full bg-neon-purple/50" />
            <span className="ml-4 text-text-secondary text-sm">
              alex@portfolio ~ command
            </span>
          </div>

          {/* Terminal Output */}
          <div
            ref={terminalRef}
            className="p-6 h-96 overflow-y-auto text-sm text-neon-cyan space-y-2 scrollbar-thin scrollbar-thumb-neon-cyan/20"
          >
            {history.map((cmd, cmdIndex) => (
              <div key={cmdIndex}>
                {cmd.output.map((line, lineIndex) => (
                  <motion.div
                    key={lineIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: lineIndex * 0.05 }}
                  >
                    {line}
                  </motion.div>
                ))}
                {cmd.input && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-neon-cyan"
                  >
                    <span className="text-neon-pink">▶</span> {cmd.input}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Terminal Input */}
          <div className="bg-dark-secondary/30 px-6 py-4 border-t border-neon-cyan/10 flex items-center gap-2">
            <span className="text-neon-pink">▶</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleCommand(input);
                }
              }}
              placeholder="Type command..."
              className="flex-1 bg-transparent outline-none text-neon-cyan placeholder-text-secondary/50"
              autoFocus
            />
          </div>
        </motion.div>

        {/* Quick Commands */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-wrap gap-3 justify-center"
        >
          {["help", "about", "projects", "skills", "contact"].map((cmd) => (
            <motion.button
              key={cmd}
              onClick={() => {
                setInput(cmd);
                setTimeout(() => handleCommand(cmd), 100);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-lg border border-neon-cyan/30 text-neon-cyan text-sm hover:bg-neon-cyan/10 hover:border-neon-cyan transition-all duration-300 font-mono"
            >
              {cmd}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
