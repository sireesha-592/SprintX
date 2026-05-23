'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

// ─── Shared primitives ────────────────────────────────────────────────────────

function Field({ label, placeholder, required, type = 'text', value, onChange }: {
  label: string; placeholder: string; required?: boolean; type?: string; value: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/70 mb-1.5">
        {label}{required && <span className="text-[#f97316] ml-0.5">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-white/30 focus:bg-white/[0.09] transition-all"
      />
    </div>
  );
}

function SelectField({ label, required, value, onChange, options, placeholder }: {
  label: string; required?: boolean; value: string; onChange: (v: string) => void; options: string[]; placeholder: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/70 mb-1.5">
        {label}{required && <span className="text-[#f97316] ml-0.5">*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-white text-sm focus:outline-none focus:border-white/30 focus:bg-white/[0.09] transition-all appearance-none cursor-pointer"
        >
          <option value="" disabled className="bg-[#0f1117] text-white/40">{placeholder}</option>
          {options.map(o => <option key={o} value={o} className="bg-[#0f1117] text-white">{o}</option>)}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
      </div>
    </div>
  );
}

function TextArea({ label, placeholder, value, onChange }: {
  label: string; placeholder: string; value: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/70 mb-1.5">{label}</label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={4}
        className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-white/30 focus:bg-white/[0.09] transition-all resize-none"
      />
    </div>
  );
}

function SuccessScreen({ onClose, color, message }: { onClose: () => void; color: string; message: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center space-y-6">
      <motion.div
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
        className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
        style={{ background: `${color}22`, border: `2px solid ${color}` }}
      >
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </motion.div>
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">You're in!</h3>
        <p className="text-white/60 text-base leading-relaxed max-w-xs mx-auto">{message}</p>
      </div>
      <button onClick={onClose} className="px-8 py-3 rounded-full border border-white/20 text-white/70 text-sm hover:border-white/40 hover:text-white transition-all">
        Close
      </button>
    </motion.div>
  );
}

// ─── Individual forms ─────────────────────────────────────────────────────────

function FounderForm({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', startup: '', stage: '', sector: '', city: '', description: '' });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  if (submitted) return <SuccessScreen onClose={onClose} color="#f97316" message="We'll reach out when programs open and when there's an opportunity that fits exactly where you are." />;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Full Name" required placeholder="Your name" value={form.name} onChange={v => set('name', v)} />
        <Field label="Email" required placeholder="you@startup.com" type="email" value={form.email} onChange={v => set('email', v)} />
      </div>
      <Field label="Startup Name" required placeholder="What's your startup called?" value={form.startup} onChange={v => set('startup', v)} />
      <div className="grid grid-cols-2 gap-4">
        <SelectField label="Stage" required value={form.stage} onChange={v => set('stage', v)} options={['Idea Stage', 'Building MVP', 'MVP Ready', 'Revenue Stage', 'Scaling']} placeholder="Select stage" />
        <SelectField label="Sector" required value={form.sector} onChange={v => set('sector', v)} options={['Sports Tech', 'eSports', 'Fitness & Wellness', 'Sports Analytics', 'Fan Engagement', 'Sports Media', 'Other']} placeholder="Select sector" />
      </div>
      <Field label="City" placeholder="Where are you based?" value={form.city} onChange={v => set('city', v)} />
      <TextArea label="What are you building?" placeholder="Brief description of your startup and the sports problem you're solving..." value={form.description} onChange={v => set('description', v)} />
      <button
        onClick={() => { if (form.name && form.email && form.startup && form.stage && form.sector) setSubmitted(true); }}
        className="w-full py-4 rounded-2xl font-bold text-white text-base transition-all hover:opacity-90 active:scale-[0.98]"
        style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)', boxShadow: '0 8px 30px rgba(249,115,22,0.35)' }}
      >
        Connect Your Startup →
      </button>
    </div>
  );
}

function MentorForm({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: '', expertise: '', linkedin: '', contribution: '' });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  if (submitted) return <SuccessScreen onClose={onClose} color="#00c9a7" message="We'll reach out when there are founders who can benefit from exactly what you bring." />;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Full Name" required placeholder="Your name" value={form.name} onChange={v => set('name', v)} />
        <Field label="Email" required placeholder="you@domain.com" type="email" value={form.email} onChange={v => set('email', v)} />
      </div>
      <Field label="Current Role & Organisation" required placeholder="e.g. CEO at XYZ Sports" value={form.role} onChange={v => set('role', v)} />
      <SelectField label="Area of Expertise" required value={form.expertise} onChange={v => set('expertise', v)} options={['Product & Tech', 'Go-to-Market', 'Fundraising', 'Sports Industry', 'Operations', 'Marketing', 'Finance', 'Legal']} placeholder="Select expertise" />
      <Field label="LinkedIn Profile" placeholder="linkedin.com/in/yourprofile" value={form.linkedin} onChange={v => set('linkedin', v)} />
      <TextArea label="How would you like to contribute?" placeholder="Tell us about your experience and how you'd like to support sports-tech founders..." value={form.contribution} onChange={v => set('contribution', v)} />
      <button
        onClick={() => { if (form.name && form.email && form.role && form.expertise) setSubmitted(true); }}
        className="w-full py-4 rounded-2xl font-bold text-white text-base transition-all hover:opacity-90 active:scale-[0.98]"
        style={{ background: 'linear-gradient(135deg, #00c9a7, #059669)', boxShadow: '0 8px 30px rgba(0,201,167,0.35)' }}
      >
        Submit Your Interest →
      </button>
    </div>
  );
}

function InvestorForm({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', org: '', type: '', sectors: '', notes: '' });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  if (submitted) return <SuccessScreen onClose={onClose} color="#f59e0b" message="We'll make sure the right opportunities reach you first." />;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Full Name" required placeholder="Your name" value={form.name} onChange={v => set('name', v)} />
        <Field label="Email" required placeholder="you@fund.com" type="email" value={form.email} onChange={v => set('email', v)} />
      </div>
      <Field label="Organisation / Fund Name" placeholder="Fund or company name" value={form.org} onChange={v => set('org', v)} />
      <SelectField label="Investor Type" required value={form.type} onChange={v => set('type', v)} options={['Angel Investor', 'Venture Capital', 'Family Office', 'Corporate VC', 'Sports Fund', 'Other']} placeholder="Select type" />
      <Field label="Sectors of Interest" placeholder="e.g. Sports Tech, eSports, Wellness" value={form.sectors} onChange={v => set('sectors', v)} />
      <TextArea label="Anything else we should know?" placeholder="Typical check size, stage preference, or how you'd like to engage with SprintX..." value={form.notes} onChange={v => set('notes', v)} />
      <button
        onClick={() => { if (form.name && form.email && form.type) setSubmitted(true); }}
        className="w-full py-4 rounded-2xl font-bold text-white text-base transition-all hover:opacity-90 active:scale-[0.98]"
        style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 8px 30px rgba(245,158,11,0.35)' }}
      >
        Get First Look →
      </button>
    </div>
  );
}

// ─── Modal config ─────────────────────────────────────────────────────────────

export type ModalType = 'founders' | 'mentors' | 'investors';

const modalConfig = {
  founders: { tag: 'FOR FOUNDERS', tagColor: '#f97316', title: 'CONNECT YOUR STARTUP', subtitle: "Tell us what you're building. We'll reach out when programs open and when there's an opportunity that fits exactly where you are.", Form: FounderForm, accentColor: '#f97316' },
  mentors:  { tag: 'FOR MENTORS',  tagColor: '#00c9a7', title: 'CONNECT AS A MENTOR',  subtitle: "Tell us who you are and how you'd like to contribute. We'll reach out when there are founders who can benefit from exactly what you bring.", Form: MentorForm,  accentColor: '#00c9a7' },
  investors:{ tag: 'FOR INVESTORS',tagColor: '#f59e0b', title: 'CONNECT AS AN INVESTOR',subtitle: "Tell us who you are and what you're looking for. We'll make sure the right opportunities reach you first.", Form: InvestorForm, accentColor: '#f59e0b' },
};

// ─── Modal shell — exported for use anywhere ──────────────────────────────────

export function ConnectModal({ type, onClose }: { type: ModalType; onClose: () => void }) {
  const config = modalConfig[type];
  const FormComponent = config.Form;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={e => e.stopPropagation()}
          className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10"
          style={{
            background: 'linear-gradient(135deg, #0d1117 0%, #111827 100%)',
            boxShadow: `0 0 0 1px rgba(255,255,255,0.05), 0 40px 80px rgba(0,0,0,0.6), 0 0 80px ${config.accentColor}18`,
          }}
        >
          <div className="h-1 w-full rounded-t-3xl" style={{ background: `linear-gradient(90deg, ${config.accentColor}, transparent)` }} />
          <div className="p-7 md:p-9">
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-xs font-bold tracking-[0.25em] uppercase mb-3 block" style={{ color: config.tagColor }}>{config.tag}</span>
                <h2 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight">{config.title}</h2>
                <p className="text-white/50 text-sm mt-3 leading-relaxed max-w-md">{config.subtitle}</p>
              </div>
              <button
                onClick={onClose}
                className="ml-4 mt-1 w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <FormComponent onClose={onClose} />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
