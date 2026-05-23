'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { ConnectModal, type ModalType } from '@/components/connect-modals';

const navItems = [
  { name: 'About', href: '/about', newTab: true },
  { name: 'Programs', href: '/programs', newTab: true },
  { name: 'Sectors', href: '#sectors', newTab: false },
  { name: 'Community', href: '#audience', newTab: false },
];

export function CinematicNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [openModal, setOpenModal] = useState<ModalType | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
      const sections = ['audience', 'sectors', 'programs', 'about'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) { setActiveSection(section); break; }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? 'py-3' : 'py-6'}`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-700 ${isScrolled ? 'glass-dark rounded-full px-6 py-2 border border-border/30' : ''}`}>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div className="relative" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Image src="/sprintx-logo.png" alt="SprintX Logo" width={220} height={70} className="object-contain h-25 w-auto" priority />
              </motion.div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  target={item.newTab ? '_blank' : undefined}
                  rel={item.newTab ? 'noopener noreferrer' : undefined}
                  className="relative px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <span className="relative z-10">{item.name}</span>
                  {activeSection === item.href.slice(1) && (
                    <motion.div layoutId="activeSection" className="absolute inset-0 rounded-full bg-primary/10 border border-primary/20" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                  )}
                  <motion.span className="absolute bottom-1 left-5 right-5 h-px bg-gradient-to-r from-transparent via-primary to-transparent" initial={{ scaleX: 0 }} whileHover={{ scaleX: 1 }} transition={{ duration: 0.3 }} />
                </Link>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Connect as Mentor → opens mentor modal */}
              <button
                onClick={() => setOpenModal('mentors')}
                className="px-5 py-2.5 text-sm font-medium text-muted-foreground rounded-full border border-border/50 hover:border-secondary/50 hover:text-secondary hover:bg-secondary/5 transition-all duration-300 cursor-pointer"
              >
                Connect as Mentor
              </button>

              {/* Connect as Startup → opens founder modal */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setOpenModal('founders')}
                className="group relative px-6 py-2.5 text-sm font-semibold text-white rounded-full overflow-hidden inline-flex items-center gap-2"
                style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)', boxShadow: '0 0 20px rgba(249,115,22,0.5), 0 0 40px rgba(249,115,22,0.25)' }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
                />
                <span className="relative z-10">
                  Connect as Startup
                </span>
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-3 rounded-full glass border border-border/30" whileTap={{ scale: 0.9 }}>
              <AnimatePresence mode="wait">
                {isMobileMenuOpen
                  ? <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X className="w-5 h-5" /></motion.div>
                  : <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><Menu className="w-5 h-5" /></motion.div>
                }
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 lg:hidden">
            <motion.div className="absolute inset-0 bg-background/95 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <div className="relative h-full flex flex-col items-center justify-center p-8">
              <nav className="space-y-2 text-center">
                {navItems.map((item, i) => (
                  <motion.div key={item.name} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ delay: i * 0.1, duration: 0.5 }}>
                    <Link
                      href={item.href}
                      target={item.newTab ? '_blank' : undefined}
                      rel={item.newTab ? 'noopener noreferrer' : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-4 text-4xl font-bold text-foreground hover:text-primary transition-colors font-[family-name:var(--font-syne)]"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ delay: 0.4, duration: 0.5 }} className="mt-12 flex flex-col gap-4 w-full max-w-xs">
                <button
                  onClick={() => { setIsMobileMenuOpen(false); setOpenModal('mentors'); }}
                  className="w-full py-4 text-center text-lg font-medium text-foreground border border-border/50 rounded-full hover:border-secondary/50 transition-all"
                >
                  Connect as Mentor
                </button>
                <button
                  onClick={() => { setIsMobileMenuOpen(false); setOpenModal('founders'); }}
                  className="w-full py-4 text-center text-lg font-semibold text-white rounded-full relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)', boxShadow: '0 0 20px rgba(249,115,22,0.5)' }}
                >
                  Connect as Startup
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal — triggered from nav */}
      {openModal && <ConnectModal type={openModal} onClose={() => setOpenModal(null)} />}
    </>
  );
}
