'use client';

import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { Twitter, Linkedin, Instagram, Mail, ArrowUpRight, Zap } from 'lucide-react';
import { useRef } from 'react';

const footerLinks = {
  programs: [
    { name: 'Spark', href: '#programs' },
    { name: 'Stride', href: '#programs' },
    { name: 'SprintX', href: '#programs' },
  ],
  sectors: [
    { name: 'Sports Tech', href: '#sectors' },
    { name: 'Wellness & Fitness', href: '#sectors' },
    { name: 'Esports & Gaming', href: '#sectors' },
  ],
  company: [
    { name: 'About', href: '#about' },
    { name: 'Community', href: '#audience' },
    { name: 'Contact', href: 'mailto:hello@sprintx.in' },
  ],
};

const socialLinks = [
  { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { name: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { name: 'Email', href: 'mailto:hello@sprintx.in', icon: Mail },
];

export function CinematicFooter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-border/30">
      {/* Background Image Layer */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background to-background/95" />
      </div>

      {/* Large background text */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <motion.span 
            className="text-[20vw] font-bold text-white/[0.02] font-[family-name:var(--font-syne)] select-none"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
          >
            SPRINTX
          </motion.span>
        </div>
      </div>

      {/* Gradient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-primary/10 blur-[200px]" />

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-[oklch(0.85_0.20_60)] flex items-center justify-center shadow-[0_0_40px_rgba(255,107,0,0.3)]">
                  <Zap className="w-7 h-7 text-primary-foreground" />
                </div>
                <motion.div 
                  className="absolute -inset-1 rounded-xl bg-primary/30 blur-lg -z-10"
                  animate={{ opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <span className="text-2xl font-bold tracking-tight text-foreground font-[family-name:var(--font-syne)]">
                SPRINT<span className="text-primary">X</span>
              </span>
            </Link>
            
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-sm">
              {"India's first full-stack sports accelerator. From idea to scale, we back founders building the future of sports-tech."}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl backdrop-blur-xl bg-white/5 border border-border/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all"
                    aria-label={social.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    whileHover={{ y: -4 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {[
              { title: 'Programs', links: footerLinks.programs },
              { title: 'Sectors', links: footerLinks.sectors },
              { title: 'Company', links: footerLinks.company },
            ].map((column, columnIndex) => (
              <motion.div
                key={column.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + columnIndex * 0.1 }}
              >
                <h4 className="text-sm font-semibold text-foreground mb-5 tracking-wide uppercase">
                  {column.title}
                </h4>
                <ul className="space-y-4">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 group"
                      >
                        {link.name}
                        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} SprintX. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm">
            <motion.span 
              className="relative flex h-2 w-2"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </motion.span>
            <span className="text-muted-foreground">Launching August 2026 · Hyderabad, India</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
