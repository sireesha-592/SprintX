'use client';

import { motion, useInView } from 'framer-motion';
import { Rocket, Users, TrendingUp } from 'lucide-react';
import { useRef, useState } from 'react';
import { ConnectModal, type ModalType } from '@/components/connect-modals';

const audiences = [
  {
    id: 'founders' as ModalType,
    label: 'FOR FOUNDERS',
    title: 'Building in Sports Tech?',
    description: 'From raw idea to first revenue to scale — your home is right here.',
    icon: Rocket,
    gradient: 'from-primary to-[oklch(0.85_0.20_60)]',
    buttonText: 'Connect Your Startup',
    stats: ['3 Programs', 'Full Journey Support', 'Investor Access'],
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
  },
  {
    id: 'mentors' as ModalType,
    label: 'FOR MENTORS',
    title: 'Built Something Worth Sharing?',
    description: 'Help the next wave of sports-tech founders build smarter, faster, better.',
    icon: Users,
    gradient: 'from-secondary to-accent',
    buttonText: 'Connect as Mentor',
    stats: ['Shape Future Founders', 'Industry Network', 'Give Back'],
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
  },
  {
    id: 'investors' as ModalType,
    label: 'FOR INVESTORS',
    title: 'Want Early Access to Deal Flow?',
    description: "First look at India's most promising sports-tech startups — before anyone else.",
    icon: TrendingUp,
    gradient: 'from-accent to-secondary',
    buttonText: 'Connect as Investor',
    stats: ['Early Deal Flow', 'Curated Startups', 'Exclusive Access'],
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
  },
];

function AudienceCard({ audience, onButtonClick }: { audience: typeof audiences[0]; onButtonClick: () => void }) {
  const Icon = audience.icon;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group cursor-pointer h-full"
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="relative h-full transition-all duration-500">
        <motion.div className={`absolute -inset-2 rounded-[2rem] bg-gradient-to-r ${audience.gradient} blur-2xl`} animate={{ opacity: isHovered ? 0.4 : 0 }} />
        <div className={`relative h-full rounded-3xl border transition-all duration-500 overflow-hidden ${isHovered ? 'border-primary/50 shadow-2xl shadow-primary/20' : 'border-border/30'}`}>
          <div className="absolute inset-0">
            <img src={audience.imageUrl} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/60" />
          </div>
          <motion.div
            className="absolute w-[200px] h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent -rotate-45"
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ x: isHovered ? ['0%', '400%'] : '-100%', opacity: isHovered ? [0, 1, 0] : 0 }}
            transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0, repeatDelay: 2 }}
            style={{ top: '20%' }}
          />
          <motion.div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${audience.gradient}`} initial={{ scaleX: 0 }} animate={{ scaleX: isHovered ? 1 : 0 }} transition={{ duration: 0.3 }} />
          <div className="relative p-6 md:p-8 lg:p-10 h-full flex flex-col">
            <motion.div className="relative mb-6" animate={{ scale: isHovered ? 1.1 : 1 }} transition={{ duration: 0.3 }}>
              <motion.div className={`absolute inset-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${audience.gradient} blur-xl`} animate={{ opacity: isHovered ? 0.7 : 0.4 }} />
              <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${audience.gradient} flex items-center justify-center shadow-lg`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            <span className={`text-xs font-semibold tracking-[0.2em] uppercase ${audience.id === 'founders' ? 'text-primary' : audience.id === 'mentors' ? 'text-secondary' : 'text-accent'}`}>
              {audience.label}
            </span>
            <h3 className="text-xl lg:text-2xl font-bold mt-3 mb-3 font-[family-name:var(--font-syne)] text-foreground">{audience.title}</h3>
            <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">{audience.description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {audience.stats.map(stat => (
                <span key={stat} className="text-xs px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-foreground/80 border border-white/10">{stat}</span>
              ))}
            </div>
            <button
              onClick={onButtonClick}
              className={`group/btn flex items-center justify-center gap-2 w-full py-4 rounded-2xl text-white font-semibold bg-gradient-to-r ${audience.gradient} transition-all hover:shadow-lg hover:opacity-90 cursor-pointer`}
            >
              {audience.buttonText}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AudienceExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  const [openModal, setOpenModal] = useState<ModalType | null>(null);

  return (
    <>
      <section ref={sectionRef} id="audience" className="relative py-20 md:py-32 lg:py-44 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-10">
            <source src="https://videos.pexels.com/video-files/5319760/5319760-uhd_2560_1440_25fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <motion.div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-primary/10 blur-[150px]" animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity }} />
          <motion.div className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-secondary/10 blur-[120px]" animate={{ scale: [1, 1.3, 1], y: [0, -30, 0] }} transition={{ duration: 8, repeat: Infinity, delay: 1 }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight font-[family-name:var(--font-syne)] leading-[1.2] mb-6">
              <span className="text-foreground">THE ONLY PLATFORM IN INDIA</span>
              <br />
              <span className="gradient-text-cyan">FOR THE FULL FOUNDER JOURNEY</span>
            </h2>
            <motion.div className="flex flex-wrap items-center justify-center gap-3 md:gap-4" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>
              {[{ label: 'SPARK THE IDEA', color: 'primary' }, { label: 'STRIDE TO REVENUE', color: 'secondary' }, { label: 'SPRINT TO SCALE', color: 'accent' }].map((step, i) => (
                <div key={step.label} className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-full backdrop-blur-xl bg-white/5 text-sm text-foreground border ${step.color === 'primary' ? 'border-primary/30' : step.color === 'secondary' ? 'border-secondary/30' : 'border-accent/30'}`}>
                    <span className={`inline-block w-2 h-2 rounded-full mr-2 ${step.color === 'primary' ? 'bg-primary' : step.color === 'secondary' ? 'bg-secondary' : 'bg-accent'}`} />
                    {step.label}
                  </span>
                  {i < 2 && <span className="text-muted-foreground hidden md:inline">→</span>}
                </div>
              ))}
            </motion.div>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {audiences.map((audience, index) => (
              <motion.div key={audience.id} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}>
                <AudienceCard audience={audience} onButtonClick={() => setOpenModal(audience.id)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {openModal && <ConnectModal type={openModal} onClose={() => setOpenModal(null)} />}
    </>
  );
}
