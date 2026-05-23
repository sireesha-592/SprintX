'use client';

import { motion, useInView } from 'framer-motion';
import { Zap, Target, Rocket, ArrowRight, Clock, Users, IndianRupee, TrendingUp, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

const programs = [
  {
    id: 'spark',
    number: '01',
    stage: 'IDEA STAGE',
    name: 'SPARK',
    tagline: 'From idea to validated MVP',
    description: 'You have a vision for how sports in India could work better. SPARK gives you the structure, mentors, and community to turn that vision into a real, testable product — without needing to figure it all out alone.',
    duration: '3–8 Months',
    tracks: 'University + Open',
    fee: '₹10,000 – ₹15,000',
    who: 'Students · Athletes · Early Founders',
    icon: Zap,
    color: '#f97316',
    colorClass: 'text-primary',
    borderClass: 'border-primary/40',
    bgClass: 'bg-primary/5',
    glowColor: 'rgba(249,115,22,0.15)',
    gradient: 'from-primary to-[oklch(0.85_0.20_60)]',
    bgImageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1920&q=80',
    highlights: [
      'Idea validation workshops',
      'Mentor-matched 1:1 sessions',
      'University & open track options',
      'MVP build support',
      'Pitch readiness training',
    ],
    ideal: 'Perfect if you have a sports-tech idea but don\'t know where to start.',
  },
  {
    id: 'stride',
    number: '02',
    stage: 'MVP STAGE',
    name: 'STRIDE',
    tagline: 'From first product to first revenue',
    description: 'You\'ve built something. Now it\'s time to get your first paying customer. STRIDE is a focused sprint that turns your working prototype into a revenue-generating product with real market traction.',
    duration: '16–20 Weeks',
    equity: '1% – 2%',
    fee: '₹25,000 – ₹30,000',
    who: 'Founders with a Working MVP',
    icon: Target,
    color: '#00c9a7',
    colorClass: 'text-secondary',
    borderClass: 'border-secondary/40',
    bgClass: 'bg-secondary/5',
    glowColor: 'rgba(0,201,167,0.15)',
    gradient: 'from-secondary to-accent',
    bgImageUrl: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80',
    highlights: [
      'Go-to-market strategy',
      'Customer discovery sprints',
      'Revenue model refinement',
      'Investor intro network',
      'Demo day showcase',
    ],
    ideal: 'Perfect if you have a working product but haven\'t cracked revenue yet.',
  },
  {
    id: 'sprintx',
    number: '03',
    stage: 'SCALE STAGE',
    name: 'SPRINTX',
    tagline: 'From revenue to scale',
    description: 'You\'re generating revenue. Now let\'s scale it. The flagship SprintX program connects you with serious investors, enterprise partners, and the full ecosystem needed to grow fast — with zero fee for the first three cohorts.',
    duration: '24 Weeks',
    equity: '3% – 5% (Cohorts 1–3)',
    fee: 'No Fee — Cohorts 1–3',
    who: 'Revenue-Stage Founders',
    icon: Rocket,
    color: '#22c55e',
    colorClass: 'text-accent',
    borderClass: 'border-accent/40',
    bgClass: 'bg-accent/5',
    glowColor: 'rgba(34,197,94,0.15)',
    gradient: 'from-accent to-secondary',
    bgImageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1920&q=80',
    highlights: [
      'Investor deal flow access',
      'Enterprise partnership intros',
      'Scale playbooks & frameworks',
      'Dedicated growth mentor',
      'No program fee for first 3 cohorts',
    ],
    ideal: 'Perfect if you\'re already earning and ready to grow fast.',
  },
];

function ProgramBlock({ program, index }: { program: typeof programs[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const Icon = program.icon;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="relative"
    >
      {/* Background image for this block */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        <img
          src={program.bgImageUrl}
          alt=""
          className="w-full h-full object-cover opacity-[0.06]"
        />
      </div>

      {/* Glow */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{ background: `radial-gradient(ellipse at ${isEven ? '20%' : '80%'} 30%, ${program.glowColor}, transparent 65%)` }}
      />

      <div className={`relative border rounded-3xl overflow-hidden ${program.borderClass}`}>
        {/* Top accent line */}
        <div className={`h-1 w-full bg-gradient-to-r ${program.gradient}`} />

        <div className="p-8 md:p-12 lg:p-16">
          {/* Top row — number + stage badge */}
          <div className="flex items-center justify-between mb-8">
            <span className={`text-xs font-bold tracking-[0.25em] uppercase px-3 py-1.5 rounded-full border ${program.borderClass} ${program.bgClass} ${program.colorClass}`}>
              {program.stage}
            </span>
            <span className="text-7xl md:text-9xl font-black text-white/[0.04] font-[family-name:var(--font-syne)] select-none leading-none">
              {program.number}
            </span>
          </div>

          {/* Main content grid */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* Left — Title + Description + CTA */}
            <div>
              {/* Icon + Title */}
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.gradient} flex items-center justify-center shadow-lg flex-shrink-0`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-5xl md:text-6xl font-black font-[family-name:var(--font-syne)] tracking-tight leading-none">
                  <span className={`bg-gradient-to-r ${program.gradient} bg-clip-text text-transparent`}>
                    {program.name}
                  </span>
                </h2>
              </div>

              <p className={`text-lg font-semibold mb-4 ${program.colorClass}`}>{program.tagline}</p>

              <p className="text-muted-foreground leading-relaxed text-base md:text-lg mb-8">
                {program.description}
              </p>

              {/* Ideal for pill */}
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${program.bgClass} border ${program.borderClass} mb-8`}>
                <CheckCircle2 className={`w-4 h-4 ${program.colorClass}`} />
                <span className="text-sm text-foreground/80">{program.ideal}</span>
              </div>

              {/* CTA */}
              <Link
                href="/"
                className={`group inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold bg-gradient-to-r ${program.gradient} hover:opacity-90 transition-all hover:shadow-xl`}
                style={{ boxShadow: `0 8px 30px ${program.glowColor}` }}
              >
                Apply for {program.name}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right — Stats + Highlights */}
            <div className="space-y-6">
              {/* Stats cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className={`p-5 rounded-2xl border ${program.borderClass} bg-background/60 backdrop-blur-sm`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className={`w-4 h-4 ${program.colorClass}`} />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Duration</span>
                  </div>
                  <p className="text-foreground font-bold text-base">{program.duration}</p>
                </div>

                <div className={`p-5 rounded-2xl border ${program.borderClass} bg-background/60 backdrop-blur-sm`}>
                  <div className="flex items-center gap-2 mb-2">
                    {program.tracks
                      ? <Users className={`w-4 h-4 ${program.colorClass}`} />
                      : <TrendingUp className={`w-4 h-4 ${program.colorClass}`} />
                    }
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      {program.tracks ? 'Tracks' : 'Equity'}
                    </span>
                  </div>
                  <p className="text-foreground font-bold text-base">
                    {program.tracks || program.equity}
                  </p>
                </div>

                <div className={`p-5 rounded-2xl border ${program.borderClass} bg-background/60 backdrop-blur-sm`}>
                  <div className="flex items-center gap-2 mb-2">
                    <IndianRupee className={`w-4 h-4 ${program.colorClass}`} />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Program Fee</span>
                  </div>
                  <p className="text-foreground font-bold text-base">{program.fee}</p>
                </div>

                <div className={`p-5 rounded-2xl border ${program.borderClass} bg-background/60 backdrop-blur-sm`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className={`w-4 h-4 ${program.colorClass}`} />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Ideal For</span>
                  </div>
                  <p className="text-foreground font-bold text-sm leading-snug">{program.who}</p>
                </div>
              </div>

              {/* Highlights list */}
              <div className={`p-6 rounded-2xl border ${program.borderClass} bg-background/60 backdrop-blur-sm`}>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">What you get</p>
                <ul className="space-y-3">
                  {program.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${program.gradient} flex-shrink-0`} />
                      <span className="text-foreground/90 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProgramsPageContent() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <div className="relative min-h-screen pt-28 pb-24">
      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 lg:px-8">

        {/* Page header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <span className="inline-flex items-center gap-3 text-sm font-medium text-primary tracking-wide uppercase mb-6">
            <span className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />
            Three Programs
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight font-[family-name:var(--font-syne)] leading-[1.05] mb-6">
            <span className="text-foreground">ONE JOURNEY.</span>
            <br />
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">EVERY STAGE.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Wherever you are in building your sports-tech company, there is a SprintX program built for exactly that stage — from raw idea all the way to scale.
          </p>

          {/* Journey path indicator */}
          <div className="flex items-center gap-0 mt-10 flex-wrap gap-y-3">
            {[
              { label: 'SPARK', sub: 'Idea → MVP', color: 'text-primary', border: 'border-primary/40', bg: 'bg-primary/10' },
              { label: 'STRIDE', sub: 'MVP → Revenue', color: 'text-secondary', border: 'border-secondary/40', bg: 'bg-secondary/10' },
              { label: 'SPRINTX', sub: 'Revenue → Scale', color: 'text-accent', border: 'border-accent/40', bg: 'bg-accent/10' },
            ].map((step, i) => (
              <div key={step.label} className="flex items-center">
                <div className={`px-5 py-2.5 rounded-full border ${step.border} ${step.bg} text-center`}>
                  <p className={`text-xs font-black tracking-widest ${step.color}`}>{step.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{step.sub}</p>
                </div>
                {i < 2 && (
                  <div className="flex items-center px-2">
                    <div className="w-8 h-px bg-gradient-to-r from-border to-border/30" />
                    <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-border/50" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Program blocks stacked */}
        <div className="space-y-8 md:space-y-12">
          {programs.map((program, index) => (
            <ProgramBlock key={program.id} program={program} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-muted-foreground mb-6 text-lg">Not sure which program is right for you?</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-border/50 text-foreground hover:border-primary/50 hover:text-primary transition-all duration-300 font-medium"
          >
            Talk to our team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
