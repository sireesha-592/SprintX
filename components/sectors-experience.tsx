'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Zap, Dumbbell, Gamepad2, ShoppingBag, GraduationCap } from 'lucide-react';
import { useRef, useState } from 'react';

const sectors = [
  {
    id: 'sports-tech',
    name: 'SPORTS TECH',
    icon: Zap,
    tags: ['AI Analytics', 'Performance', 'Smart Infra'],
    color: 'primary',
    gradient: 'from-primary to-[oklch(0.85_0.20_60)]',
    description: 'Data-driven solutions powering athlete performance and stadium innovation.',
    imageUrl: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=800&q=80',
  },
  {
    id: 'wellness',
    name: 'WELLNESS & FITNESS',
    icon: Dumbbell,
    tags: ['Health Tech', 'Nutrition', 'Recovery'],
    color: 'secondary',
    gradient: 'from-secondary to-accent',
    description: 'Technology transforming how athletes and fans approach health.',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  },
  {
    id: 'esports',
    name: 'ESPORTS & GAMING',
    icon: Gamepad2,
    tags: ['Broadcasting', 'Content', 'League Ops'],
    color: 'accent',
    gradient: 'from-accent to-secondary',
    description: 'Next-gen entertainment experiences for the digital sports era.',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80',
  },
  {
    id: 'commerce',
    name: 'SPORTS COMMERCE',
    icon: ShoppingBag,
    tags: ['Merchandising', 'Ticketing', 'Marketplace'],
    color: 'primary',
    gradient: 'from-primary to-secondary',
    description: 'Reimagining how sports products and experiences are bought and sold.',
    imageUrl: 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=800&q=80',
  },
  {
    id: 'education',
    name: 'SPORTS EDUCATION',
    icon: GraduationCap,
    tags: ['Grassroots', 'Academy', 'Coaching Tech'],
    color: 'secondary',
    gradient: 'from-secondary to-primary',
    description: 'Building the foundation for the next generation of athletes.',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
  },
];

function SectorOrb({ 
  sector, 
  index, 
  total,
  hoveredIndex,
  setHoveredIndex 
}: { 
  sector: typeof sectors[0];
  index: number;
  total: number;
  hoveredIndex: number | null;
  setHoveredIndex: (i: number | null) => void;
}) {
  const Icon = sector.icon;
  const isHovered = hoveredIndex === index;
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  const radius = 180;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{ left: '50%', top: '50%' }}
      initial={{ x: 0, y: 0, scale: 0 }}
      animate={{ 
        x: x - 40,
        y: y - 40,
        scale: isHovered ? 1.2 : 1,
      }}
      transition={{ 
        type: 'spring', 
        stiffness: 200, 
        damping: 20,
        delay: index * 0.1 
      }}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {/* Glow effect */}
      <motion.div
        className={`absolute inset-0 rounded-full bg-gradient-to-br ${sector.gradient} blur-xl`}
        animate={{ opacity: isHovered ? 0.6 : 0.2, scale: isHovered ? 1.5 : 1 }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Orb with image background */}
      <motion.div 
        className={`relative w-20 h-20 rounded-full overflow-hidden border-2 border-white/30`}
        whileHover={{ rotate: 10 }}
      >
        <img 
          src={sector.imageUrl} 
          alt={sector.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-br ${sector.gradient} opacity-70`} />
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="w-8 h-8 text-white drop-shadow-lg" />
        </div>
      </motion.div>

      {/* Label */}
      <motion.div
        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 whitespace-nowrap"
        animate={{ opacity: isHovered ? 1 : 0.7 }}
      >
        <span className={`text-xs font-semibold tracking-wider ${
          isHovered ? 'text-foreground' : 'text-muted-foreground'
        }`}>
          {sector.name}
        </span>
      </motion.div>
    </motion.div>
  );
}

export function SectorsExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedSector, setSelectedSector] = useState<typeof sectors[0] | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const rotateCenter = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const activeSector = hoveredIndex !== null ? sectors[hoveredIndex] : selectedSector;

  return (
    <section 
      ref={sectionRef} 
      id="sectors" 
      className="relative py-20 md:py-32 lg:py-44 overflow-hidden"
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
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        >
          <source src="https://videos.pexels.com/video-files/4761553/4761553-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </motion.div>

      {/* Animated Glow Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-[200px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <span className="inline-flex items-center gap-3 text-sm font-medium text-primary tracking-wide uppercase mb-6">
            <span className="w-12 h-px bg-primary" />
            Eligible Sectors
            <span className="w-12 h-px bg-primary" />
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-[family-name:var(--font-syne)] leading-[1.1]">
            <span className="text-foreground">WE BACK FOUNDERS</span>
            <br />
            <span className="gradient-text">BUILDING IN</span>
          </h2>
        </motion.div>

        {/* Interactive Sectors Display */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Orbital Visualization - Desktop */}
          <motion.div 
            className="relative w-full lg:w-1/2 aspect-square max-w-[500px] hidden md:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Center hub */}
            <motion.div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-gradient-animated p-[2px]"
              style={{ rotate: rotateCenter }}
            >
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <span className="text-2xl font-bold gradient-text font-[family-name:var(--font-syne)]">5</span>
              </div>
            </motion.div>

            {/* Orbit rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-border/20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full border border-border/10" />

            {/* Sector orbs */}
            {sectors.map((sector, index) => (
              <SectorOrb
                key={sector.id}
                sector={sector}
                index={index}
                total={sectors.length}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
              />
            ))}
          </motion.div>

          {/* Mobile Cards */}
          <div className="md:hidden grid grid-cols-2 gap-4 w-full">
            {sectors.map((sector, index) => {
              const Icon = sector.icon;
              return (
                <motion.div
                  key={sector.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedSector(sector)}
                  className={`relative p-4 rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                    selectedSector?.id === sector.id 
                      ? 'border-primary/50' 
                      : 'border-border/30'
                  }`}
                >
                  {/* Background image */}
                  <div className="absolute inset-0">
                    <img src={sector.imageUrl} alt="" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 bg-background/80" />
                  </div>
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${sector.gradient} flex items-center justify-center mb-3`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-sm font-semibold">{sector.name}</h3>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Info Panel */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="relative glass-strong rounded-3xl border border-border/30 p-6 md:p-10 min-h-[300px] overflow-hidden">
              {/* Background image layer */}
              {activeSector && (
                <motion.div 
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <img 
                    src={activeSector.imageUrl} 
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/90" />
                </motion.div>
              )}
              
              <div className="relative">
                {activeSector ? (
                  <motion.div
                    key={activeSector.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeSector.gradient} flex items-center justify-center shadow-lg`}>
                        <activeSector.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold font-[family-name:var(--font-syne)]">
                          {activeSector.name}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-lg text-muted-foreground mb-6">
                      {activeSector.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {activeSector.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-sm px-4 py-2 rounded-full bg-gradient-to-r ${activeSector.gradient} text-white font-medium`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mb-4">
                      <Zap className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">
                      Hover over a sector to explore
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
