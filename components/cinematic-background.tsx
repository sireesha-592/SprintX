'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

// Particle system for energy effect
function EnergyParticle({ delay, x }: { delay: number; x: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-primary"
      style={{ left: `${x}%` }}
      initial={{ y: '100vh', opacity: 0, scale: 0 }}
      animate={{
        y: '-10vh',
        opacity: [0, 1, 1, 0],
        scale: [0, 1, 1, 0],
      }}
      transition={{
        duration: 12,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

// Light streak effect
function LightStreak({ delay, angle }: { delay: number; angle: number }) {
  return (
    <motion.div
      className="absolute w-[200px] h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent"
      style={{ 
        rotate: `${angle}deg`,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
      initial={{ x: '-100%', opacity: 0 }}
      animate={{ x: '200%', opacity: [0, 1, 0] }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

// Floating orb
function FloatingOrb({ 
  color, 
  size, 
  x, 
  y, 
  blur = 80 
}: { 
  color: string; 
  size: number; 
  x: number; 
  y: number;
  blur?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        top: `${y}%`,
        background: color,
        filter: `blur(${blur}px)`,
      }}
      animate={{
        x: [0, 30, -20, 0],
        y: [0, -40, 20, 0],
        scale: [1, 1.1, 0.9, 1],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

export function CinematicBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.08_0.02_260)] via-background to-background" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Floating orbs - ambient lighting */}
      <FloatingOrb color="oklch(0.75 0.22 45 / 0.15)" size={400} x={10} y={20} blur={120} />
      <FloatingOrb color="oklch(0.78 0.18 195 / 0.1)" size={500} x={70} y={60} blur={150} />
      <FloatingOrb color="oklch(0.72 0.22 145 / 0.08)" size={350} x={85} y={10} blur={100} />
      <FloatingOrb color="oklch(0.75 0.22 45 / 0.1)" size={300} x={20} y={80} blur={100} />
      
      {/* Stadium light effect from top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-[40%] bg-gradient-radial from-white/[0.02] via-transparent to-transparent" />
      
      {/* Energy particles */}
      {[...Array(15)].map((_, i) => (
        <EnergyParticle key={i} delay={i * 0.8} x={5 + i * 6.5} />
      ))}
      
      {/* Light streaks */}
      {[...Array(5)].map((_, i) => (
        <LightStreak key={i} delay={i * 1.5} angle={-45 + i * 5} />
      ))}
      
      {/* Scan line effect */}
      <motion.div
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/10 to-transparent"
        animate={{ y: ['-10vh', '110vh'] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      {/* Noise texture overlay */}
      <div className="absolute inset-0 noise-overlay" />
      
      {/* Vignette effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,oklch(0.05_0.01_260/0.4)_100%)]" />
    </div>
  );
}
