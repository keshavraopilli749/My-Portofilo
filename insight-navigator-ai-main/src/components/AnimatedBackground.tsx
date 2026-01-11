import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const AnimatedBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Dark Base Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
      
      {/* Deep Purple/Blue Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-950/50 via-transparent to-blue-950/50" />

      {/* Animated Gradient Orbs - Darker Theme */}
      <motion.div
        className="absolute top-0 -left-40 w-80 h-80 bg-violet-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-60"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-40 -right-40 w-80 h-80 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-60"
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute -bottom-32 left-1/3 w-96 h-96 bg-fuchsia-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-60"
        animate={{
          x: [0, -50, 0],
          y: [0, -50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Additional Dark Theme Orbs */}
      <motion.div
        className="absolute top-1/2 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full mix-blend-screen filter blur-3xl opacity-50"
        animate={{
          x: [0, 80, 0],
          y: [0, -60, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-purple-500/15 rounded-full mix-blend-screen filter blur-3xl opacity-50"
        animate={{
          x: [0, -70, 0],
          y: [0, 40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 23,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Geometric Shapes - Glowing Dark Theme */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 border-2 border-violet-500/30 rounded-3xl rotate-45 shadow-lg shadow-violet-500/10"
        animate={{
          y: [0, -30, 0],
          rotate: [45, 65, 45],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 border-2 border-cyan-500/30 rounded-full shadow-lg shadow-cyan-500/10"
        animate={{
          y: [0, 40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          x: -mousePosition.x,
          y: -mousePosition.y,
        }}
      />

      <motion.div
        className="absolute top-1/2 right-1/3 w-32 h-32 border-2 border-fuchsia-500/30 rounded-2xl rotate-12 shadow-lg shadow-fuchsia-500/10"
        animate={{
          y: [0, -20, 0],
          rotate: [12, 32, 12],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Additional Geometric Elements */}
      <motion.div
        className="absolute top-1/3 right-1/2 w-40 h-40 border border-blue-400/20 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Dark Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 92, 246, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(139, 92, 246, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Glowing Floating Particles - Dark Theme */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`bg-particle-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            background: i % 3 === 0 
              ? 'rgba(139, 92, 246, 0.6)' 
              : i % 3 === 1 
              ? 'rgba(6, 182, 212, 0.6)'
              : 'rgba(217, 70, 239, 0.6)',
            boxShadow: i % 3 === 0 
              ? '0 0 10px rgba(139, 92, 246, 0.5)' 
              : i % 3 === 1 
              ? '0 0 10px rgba(6, 182, 212, 0.5)'
              : '0 0 10px rgba(217, 70, 239, 0.5)',
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Dark Animated Gradient Mesh */}
      <motion.div
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            radial-gradient(at 20% 30%, rgba(139, 92, 246, 0.15) 0px, transparent 50%),
            radial-gradient(at 80% 70%, rgba(6, 182, 212, 0.15) 0px, transparent 50%),
            radial-gradient(at 50% 50%, rgba(217, 70, 239, 0.15) 0px, transparent 50%),
            radial-gradient(at 90% 20%, rgba(59, 130, 246, 0.12) 0px, transparent 50%)
          `,
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 3D Perspective Lines - Dark Theme */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="rgba(139, 92, 246, 0.5)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.3)" />
            <stop offset="50%" stopColor="rgba(6, 182, 212, 0.3)" />
            <stop offset="100%" stopColor="rgba(217, 70, 239, 0.3)" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Dark Radial Gradient Overlays */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-transparent via-slate-900/50 to-slate-950" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-slate-950 to-transparent" />
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/40" />
    </div>
  );
};

export default AnimatedBackground;

