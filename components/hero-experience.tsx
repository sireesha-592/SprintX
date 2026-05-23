'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Zap } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';

// Animated counter for stats
function AnimatedStat({ value, label, suffix = '' }: { value: string; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const numValue = parseInt(value);
  const isNumber = !isNaN(numValue);

  useEffect(() => {
    if (isNumber) {
      const duration = 2000;
      const steps = 60;
      const increment = numValue / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= numValue) {
          setCount(numValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [numValue, isNumber]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-bold gradient-text font-[family-name:var(--font-syne)]">
        {isNumber ? count : value}{suffix}
      </div>
      <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{label}</div>
    </motion.div>
  );
}

export function HeroExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.15]);

  return (
    <section ref={containerRef} className="cinematic-section relative flex flex-col overflow-hidden">
      {/* FULL-SCREEN VIDEO BACKGROUND */}
      <motion.div 
        className="absolute inset-0"
        style={{ y, scale }}
      >
        {/* Video Layer - Stadium atmosphere */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=80"
        >
          <source src="https://videos.pexels.com/video-files/3191950/3191950-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        
        {/* Cinematic Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background/95" />
        
        {/* Stadium Radial Lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(0.75_0.22_45/0.2),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_70%_100%,oklch(0.78_0.18_195/0.15),transparent_60%)]" />
        
        {/* Moving Light Streaks */}
        <motion.div
          className="absolute w-[800px] h-[3px] bg-gradient-to-r from-transparent via-primary/60 to-transparent -rotate-45"
          animate={{
            x: ['-100%', '200%'],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
          style={{ top: '20%', left: 0 }}
        />
        <motion.div
          className="absolute w-[600px] h-[2px] bg-gradient-to-r from-transparent via-secondary/50 to-transparent -rotate-45"
          animate={{
            x: ['-100%', '200%'],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', repeatDelay: 3, delay: 1 }}
          style={{ top: '40%', left: 0 }}
        />
        <motion.div
          className="absolute w-[500px] h-[2px] bg-gradient-to-r from-transparent via-accent/40 to-transparent -rotate-45"
          animate={{
            x: ['-100%', '200%'],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 4, delay: 2 }}
          style={{ top: '70%', left: 0 }}
        />

        {/* Animated Spotlight */}
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px]"
          animate={{
            x: ['-30%', '70%', '-30%'],
            y: ['10%', '30%', '10%'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{ left: 0, top: 0 }}
        />
        
        {/* Film Grain Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
        />
      </motion.div>

      {/* Announcement Banner */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="relative z-10 border-b border-border/20 backdrop-blur-sm"
      >
        <Link 
          href="#programs" 
          className="flex items-center justify-center gap-4 py-3 px-4 text-sm group"
        >
          <span className="flex items-center gap-2">
            <motion.span 
              className="relative flex h-2 w-2"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </motion.span>
            <span className="text-accent font-medium">LAUNCHING AUG 2026</span>
          </span>
          <span className="hidden sm:inline text-muted-foreground">·</span>
          <span className="hidden sm:inline text-foreground/80">{"India's Sports Innovation Era Begins"}</span>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
        </Link>
      </motion.div>

      {/* Main Hero Content */}
      <motion.div 
        style={{ opacity }}
        className="flex-1 flex items-center justify-center px-4 pt-20 pb-32 relative z-10"
      >
        <div className="max-w-6xl mx-auto text-center">
          {/* Cinematic Headline */}
          <div className="space-y-2 md:space-y-4 mb-8 md:mb-12">
            {[
              { text: "INDIA'S", style: 'text-foreground drop-shadow-[0_4px_30px_rgba(255,107,0,0.3)]' },
              { text: 'SPORTS', style: 'gradient-text drop-shadow-[0_4px_30px_rgba(255,107,0,0.4)]' },
              { text: 'INNOVATION', style: 'gradient-text-cyan drop-shadow-[0_4px_30px_rgba(0,201,167,0.4)]' },
              { text: 'ACCELERATOR', style: 'text-foreground/90' },
            ].map((line, i) => (
              <motion.div
                key={line.text}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ 
                  delay: 1.2 + i * 0.15, 
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="overflow-hidden"
              >
                <h1 className={`text-[clamp(2.5rem,10vw,8rem)] font-bold tracking-tighter leading-[0.85] font-[family-name:var(--font-syne)] ${line.style}`}>
                  {line.text}
                </h1>
              </motion.div>
            ))}
          </div>

          {/* Subheadline */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed px-4"
          >
            The only platform in India that takes sports-tech founders from raw idea
            to funded, scaled company — inside a single ecosystem.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="#audience"
                className="group relative inline-flex items-center gap-3 px-8 py-4 text-base font-semibold text-primary-foreground rounded-full bg-gradient-to-r from-primary via-[oklch(0.80_0.20_55)] to-primary bg-[length:200%_100%] hover:bg-right transition-all duration-500 overflow-hidden shadow-[0_0_40px_rgba(255,107,0,0.3)]"
              >
                <Zap className="w-5 h-5" />
                <span>Connect Your Startup</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                
                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
              </Link>
            </motion.div>
            
            <Link
              href="#programs"
              className="group inline-flex items-center gap-3 px-8 py-4 text-base font-medium text-foreground rounded-full glass border border-border/50 hover:border-secondary/50 hover:bg-secondary/5 transition-all duration-300 backdrop-blur-xl"
            >
              <Play className="w-4 h-4 text-secondary" />
              <span>Explore Programs</span>
            </Link>
          </motion.div>

          {/* Floating Stats */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2.3, duration: 0.8 }}
            className="mt-16 md:mt-24 flex flex-wrap items-center justify-center gap-8 md:gap-16"
          >
            <AnimatedStat value="3" label="Programs" />
            <AnimatedStat value="5" label="Sectors" />
            <AnimatedStat value="Aug" label="2026 Launch" />
            <AnimatedStat value="∞" label="Possibilities" />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] text-muted-foreground uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
