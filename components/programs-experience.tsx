'use client';

import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Zap, Target, Rocket, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';

const programs = [
  {
    id: 'spark',
    number: '01',
    stage: 'IDEA STAGE',
    name: 'SPARK',
    tagline: 'From idea to validated MVP',
    duration: '3-8 Months',
    tracks: 'University + Open',
    fee: '₹10,000-15,000',
    who: 'Students · Athletes · Early Founders',
    icon: Zap,
    color: 'primary',
    gradient: 'from-primary to-[oklch(0.85_0.20_60)]',
    bgGlow: 'oklch(0.75 0.22 45 / 0.3)',
    // Different sports background for each program
    videoUrl: 'https://videos.pexels.com/video-files/5485148/5485148-uhd_2560_1440_25fps.mp4',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934- voices-8cd52e0a5c91?w=1920&q=80',
    bgImageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1920&q=80',
  },
  {
    id: 'stride',
    number: '02',
    stage: 'MVP STAGE',
    name: 'STRIDE',
    tagline: 'From first product to first revenue',
    duration: '16-20 Weeks',
    equity: '1%-2%',
    fee: '₹25,000-30,000',
    who: 'Founders with Working MVP',
    icon: Target,
    color: 'secondary',
    gradient: 'from-secondary to-accent',
    bgGlow: 'oklch(0.78 0.18 195 / 0.3)',
    videoUrl: 'https://videos.pexels.com/video-files/3191950/3191950-uhd_2560_1440_25fps.mp4',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=80',
    bgImageUrl: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80',
  },
  {
    id: 'sprintx',
    number: '03',
    stage: 'SCALE STAGE',
    name: 'SPRINTX',
    tagline: 'From revenue to scale',
    duration: '24 Weeks',
    equity: '3%-5% (Cohorts 1-3)',
    fee: 'No Fee — Cohorts 1-3',
    who: 'Revenue-Stage Founders',
    icon: Rocket,
    color: 'accent',
    gradient: 'from-accent to-secondary',
    bgGlow: 'oklch(0.72 0.22 145 / 0.3)',
    videoUrl: 'https://videos.pexels.com/video-files/5319760/5319760-uhd_2560_1440_25fps.mp4',
    imageUrl: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=1920&q=80',
    bgImageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1920&q=80',
  },
];

function ProgramSlide({ program, isActive }: { program: typeof programs[0]; isActive: boolean }) {
  const Icon = program.icon;

  return (
    <motion.div
      className={`relative w-[90vw] md:w-[70vw] lg:w-[60vw] h-[70vh] md:h-[75vh] flex-shrink-0 rounded-3xl overflow-hidden transition-all duration-700 ${
        isActive ? 'opacity-100 scale-100' : 'opacity-40 scale-95'
      }`}
      initial={false}
      animate={{ 
        filter: isActive ? 'blur(0px)' : 'blur(2px)',
      }}
    >
      {/* Background Image Layer */}
      <div className="absolute inset-0">
        <img 
          src={program.bgImageUrl} 
          alt=""
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000"
          style={{ transform: isActive ? 'scale(1.05)' : 'scale(1)' }}
        />
        {/* Dark cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70" />
      </div>
      
      {/* Background glow */}
      <motion.div 
        className="absolute inset-0 opacity-60"
        animate={{ opacity: isActive ? 0.6 : 0.3 }}
        style={{
          background: `radial-gradient(ellipse at 30% 20%, ${program.bgGlow}, transparent 60%)`,
        }}
      />

      {/* Moving light streak */}
      {isActive && (
        <motion.div
          className={`absolute w-[400px] h-[2px] bg-gradient-to-r from-transparent via-white/40 to-transparent -rotate-45`}
          animate={{
            x: ['-100%', '300%'],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          style={{ top: '30%', left: 0 }}
        />
      )}
      
      {/* Glass card content */}
      <div className="absolute inset-0 glass-strong border border-border/30">
        {/* Top gradient line */}
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${program.gradient}`} />
        
        <div className="h-full flex flex-col p-6 md:p-10 lg:p-16">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <motion.span 
                className={`text-xs tracking-[0.3em] uppercase font-medium ${
                  program.color === 'primary' ? 'text-primary' :
                  program.color === 'secondary' ? 'text-secondary' : 'text-accent'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isActive ? 1 : 0.5, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                {program.stage}
              </motion.span>
              <motion.h3 
                className="text-5xl md:text-7xl lg:text-8xl font-bold font-[family-name:var(--font-syne)] mt-2 flex items-baseline gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0.5, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <span className={`bg-gradient-to-r ${program.gradient} bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(255,107,0,0.3)]`}>
                  {program.name}
                </span>
                <span className="text-[4rem] md:text-[6rem] lg:text-[8rem] font-bold text-muted/10">
                  {program.number}
                </span>
              </motion.h3>
              <motion.p 
                className="text-xl md:text-2xl text-muted-foreground mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: isActive ? 1 : 0.5 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {program.tagline}
              </motion.p>
            </div>
            
            <motion.div 
              className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${program.gradient} flex items-center justify-center shadow-[0_0_40px_rgba(255,107,0,0.3)]`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: isActive ? 1 : 0.8, opacity: isActive ? 1 : 0.5 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </motion.div>
          </div>

          {/* Details Grid */}
          <motion.div 
            className="grid grid-cols-2 gap-4 mb-8 flex-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0.5, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {[
              { label: 'Duration', value: program.duration },
              { label: program.tracks ? 'Tracks' : 'Equity', value: program.tracks || program.equity },
              { label: 'Fee', value: program.fee },
              { label: 'Ideal For', value: program.who },
            ].map((item, i) => (
              <div 
                key={item.label}
                className={`p-4 md:p-6 rounded-2xl bg-background/50 border border-border/30 backdrop-blur-xl ${i === 3 ? 'col-span-2' : ''}`}
              >
                <span className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</span>
                <p className="text-foreground font-semibold mt-1 text-sm md:text-base">{item.value}</p>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0.5, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href="#audience"
              className={`group flex items-center justify-center gap-2 w-full py-4 rounded-2xl text-white font-semibold bg-gradient-to-r ${program.gradient} hover:shadow-lg hover:shadow-${program.color}/30 transition-all`}
            >
              Connect Your Startup
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProgramsExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  // Auto-advance carousel
  useEffect(() => {
    if (isDragging) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % programs.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isDragging]);

  // Scroll to active slide
  useEffect(() => {
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.scrollWidth / programs.length;
      carouselRef.current.scrollTo({
        left: activeIndex * slideWidth - (window.innerWidth - slideWidth) / 2,
        behavior: 'smooth',
      });
    }
  }, [activeIndex]);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % programs.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + programs.length) % programs.length);

  return (
    <section 
      ref={sectionRef} 
      id="programs" 
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background Video Layer */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        >
          <source src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px]" />
      </motion.div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative max-w-7xl mx-auto px-4 lg:px-8 mb-12 md:mb-20"
      >
        <span className="inline-flex items-center gap-3 text-sm font-medium text-primary tracking-wide uppercase mb-6">
          <span className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />
          Three Programs
        </span>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight font-[family-name:var(--font-syne)] leading-[1.1]">
          <span className="text-foreground">ONE JOURNEY.</span>
          <br />
          <span className="gradient-text-cyan">EVERY STAGE.</span>
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground mt-6 max-w-2xl">
          Wherever you are in building your sports-tech company, there is a SprintX program built for exactly that stage.
        </p>
      </motion.div>

      {/* Carousel */}
      <div className="relative">
        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full glass-strong border border-border/30 flex items-center justify-center text-foreground hover:text-primary hover:border-primary/50 transition-all backdrop-blur-xl"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full glass-strong border border-border/30 flex items-center justify-center text-foreground hover:text-primary hover:border-primary/50 transition-all backdrop-blur-xl"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slides Container */}
        <div
          ref={carouselRef}
          className="flex gap-6 md:gap-8 overflow-x-auto scrollbar-hide px-[5vw] md:px-[15vw] py-8"
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {programs.map((program, index) => (
            <div
              key={program.id}
              onClick={() => setActiveIndex(index)}
              className="cursor-pointer"
              style={{ scrollSnapAlign: 'center' }}
            >
              <ProgramSlide program={program} isActive={index === activeIndex} />
            </div>
          ))}
        </div>

        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-3 mt-8">
          {programs.map((program, index) => (
            <button
              key={program.id}
              onClick={() => setActiveIndex(index)}
              className={`relative transition-all duration-500 ${
                index === activeIndex ? 'w-12' : 'w-3'
              } h-3 rounded-full overflow-hidden`}
            >
              <div className={`absolute inset-0 ${
                index === activeIndex 
                  ? `bg-gradient-to-r ${program.gradient}` 
                  : 'bg-muted/50'
              }`} />
              {index === activeIndex && (
                <motion.div
                  className="absolute inset-0 bg-white/30"
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 6, ease: 'linear' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
