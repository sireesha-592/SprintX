'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const storyFrames = [
  {
    number: '01',
    title: "INDIA'S FIRST",
    subtitle: 'FULL-STACK',
    highlight: 'SPORTS ACCELERATOR',
    description: 'Sports in India is no longer just a game. It is a billion-dollar innovation frontier — and until now, the founders, athletes, and builders solving its biggest problems had nowhere to call home.',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=80',
    videoUrl: 'https://videos.pexels.com/video-files/3191950/3191950-uhd_2560_1440_25fps.mp4',
  },
  {
    number: '02',
    title: 'WE TAKE FOUNDERS',
    subtitle: 'FROM WHEREVER',
    highlight: 'THEY ARE',
    description: 'A raw idea, a working product, or a revenue-stage company — we give them the structure, network, and momentum to actually scale.',
    imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1920&q=80',
    videoUrl: 'https://videos.pexels.com/video-files/5485148/5485148-uhd_2560_1440_25fps.mp4',
  },
  {
    number: '03',
    title: 'NOT A COURSE',
    subtitle: 'NOT AN EVENT',
    highlight: 'AN ECOSYSTEM',
    description: 'We are a full-stack accelerator with three connected programs that keeps founders moving forward at every stage.',
    imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1920&q=80',
    videoUrl: 'https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4',
  },
];

const ecosystem = [
  { name: 'Inve Sports Venture', type: 'Holding Company' },
  { name: 'Sports Tech Podium', type: 'Discovery Engine' },
  { name: 'South Clan', type: 'Grassroots Partner' },
  { name: 'Network+', type: 'Industry Network' },
];

function StoryFrame({ frame, index }: { frame: typeof storyFrames[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: '-40%' });

  return (
    <motion.div
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: isInView ? 1 : 0.3 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Video/Image Layer */}
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: isInView ? 1 : 1.1 }}
        transition={{ duration: 1.5 }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster={frame.imageUrl}
        >
          <source src={frame.videoUrl} type="video/mp4" />
        </video>
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80" />
      </motion.div>

      {/* Moving light streak */}
      {isInView && (
        <motion.div
          className="absolute w-[600px] h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent -rotate-45"
          animate={{
            x: ['-100%', '200%'],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          style={{ top: '30%', left: 0 }}
        />
      )}

      <div className="relative max-w-5xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Number */}
          <motion.div 
            className="lg:col-span-2 hidden lg:flex items-center justify-center"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: isInView ? 1 : 0.5, opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[8rem] font-bold text-white/5 font-[family-name:var(--font-syne)]">
              {frame.number}
            </span>
          </motion.div>

          {/* Content */}
          <div className="lg:col-span-10">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: isInView ? 0 : 50, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-2 mb-8"
            >
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight font-[family-name:var(--font-syne)] leading-[1.1]">
                <span className="text-foreground drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]">{frame.title}</span>
              </h2>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight font-[family-name:var(--font-syne)] leading-[1.1]">
                <span className="gradient-text drop-shadow-[0_4px_30px_rgba(255,107,0,0.3)]">{frame.subtitle}</span>
              </h2>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight font-[family-name:var(--font-syne)] leading-[1.1]">
                <span className="gradient-text-cyan drop-shadow-[0_4px_30px_rgba(0,201,167,0.3)]">{frame.highlight}</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: isInView ? 0 : 30, opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-foreground/80 leading-relaxed max-w-2xl backdrop-blur-sm bg-background/20 p-4 rounded-2xl"
            >
              {frame.description}
            </motion.p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AboutExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const ecosystemRef = useRef<HTMLDivElement>(null);
  const isEcosystemInView = useInView(ecosystemRef, { once: true, margin: '-20%' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={sectionRef} id="about" className="relative">
      {/* Progress indicator */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 h-48 w-1 rounded-full bg-muted/20 hidden xl:block z-40">
        <motion.div 
          className="w-full rounded-full bg-gradient-to-b from-primary via-secondary to-accent"
          style={{ height: progressHeight }}
        />
      </div>

      {/* Story frames */}
      {storyFrames.map((frame, index) => (
        <StoryFrame key={frame.number} frame={frame} index={index} />
      ))}

      {/* Ecosystem section */}
      <div ref={ecosystemRef} className="relative min-h-screen flex items-center justify-center py-20 px-4 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 40 }}
            animate={isEcosystemInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative mb-16"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-secondary via-secondary to-transparent" />
            <div className="pl-8 py-4">
              <p className="text-xl md:text-2xl lg:text-3xl font-medium italic text-secondary leading-relaxed">
                &ldquo;No other platform in India covers the full founder journey — from idea to investment — inside a single sports innovation ecosystem.&rdquo;
              </p>
            </div>
          </motion.blockquote>

          {/* Ecosystem */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isEcosystemInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-strong rounded-3xl p-6 md:p-10 border border-border/30"
          >
            <p className="text-xs text-muted-foreground tracking-[0.2em] uppercase mb-8">
              The SprintX Ecosystem
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {ecosystem.map((partner, index) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isEcosystemInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.4 + index * 0.1,
                  }}
                  className="group flex items-center justify-between p-5 rounded-2xl bg-background/50 border border-border/30 hover:border-primary/30 hover:bg-primary/5 transition-all backdrop-blur-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${
                      index % 3 === 0 ? 'bg-primary' :
                      index % 3 === 1 ? 'bg-secondary' : 'bg-accent'
                    } group-hover:scale-125 transition-transform shadow-lg`} />
                    <span className="font-medium text-foreground">{partner.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{partner.type}</span>
                </motion.div>
              ))}
            </div>

            {/* Decorative orbit */}
            <div className="relative mt-12 h-48 flex items-center justify-center">
              <motion.div 
                className="absolute w-32 h-32 rounded-full border border-border/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div 
                className="absolute w-48 h-48 rounded-full border border-border/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              />
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.85_0.20_60)] flex items-center justify-center glow-orange shadow-[0_0_60px_rgba(255,107,0,0.4)]">
                <span className="text-primary-foreground font-bold text-2xl font-[family-name:var(--font-syne)]">S</span>
              </div>
              
              {/* Orbiting dots */}
              <motion.div 
                className="absolute w-4 h-4 rounded-full bg-secondary shadow-[0_0_20px_rgba(0,201,167,0.5)]"
                animate={{ 
                  rotate: 360,
                  x: [0, 80, 0, -80, 0],
                  y: [80, 0, -80, 0, 80],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div 
                className="absolute w-3 h-3 rounded-full bg-accent shadow-[0_0_15px_rgba(34,197,94,0.5)]"
                animate={{ 
                  rotate: -360,
                  x: [0, -60, 0, 60, 0],
                  y: [60, 0, -60, 0, 60],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
