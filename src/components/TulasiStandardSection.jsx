import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';
import { contactConfig } from '../config/contact';

const STANDARDS = [
  {
    code: '01',
    label: 'DTCP Approvals First',
    detail: 'Clear layout planning and statutory approvals handled before construction begins.',
  },
  {
    code: '02',
    label: 'Quality Construction',
    detail: 'Consistent workmanship and materials across plotted layouts, villas, and apartments.',
  },
  {
    code: '03',
    label: 'In-House Execution',
    detail: 'Architecture, construction, interiors, security, and handover managed by our own teams.',
  },
  {
    code: '04',
    label: 'Transparent Dealing',
    detail: 'Clear communication, documented terms, and direct accountability from one trusted developer.',
  },
];

const TulasiStandardSection = () => {
  const scrollToContact = (e) => {
    e.preventDefault();
    const contactElem = document.querySelector('#contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', '#contact');
    }
  };

  return (
    <section id="standard" className="scroll-mt-28 md:scroll-mt-32 bg-[#fbf9f4] px-6 py-20 md:px-10 md:py-24 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-[#102c1c]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#102c1c]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1d6b3e] mb-4">
              <ShieldCheck size={14} className="text-[#1d6b3e]" />
              03 · THE TULASI STANDARD
            </div>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.8rem)] font-light leading-[0.96] tracking-[-0.04em] text-[#102c1c]">
              Clear Approvals, Honest Dealing &amp; Quality Construction.
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#3d5345] leading-relaxed max-w-2xl">
              From DTCP-approved layouts to finished villas, our focus is straightforward: sound planning, documented clarity, and one experienced developer accountable from start to handover.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="#contact"
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#102c1c] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#1d6b3e] shadow-[0_4px_16px_rgba(16,44,28,0.12)] text-center"
            >
              <span>Speak With Our Team</span>
              <ArrowRight size={15} />
            </a>
            <a
              href={`tel:${contactConfig.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#102c1c]/20 bg-white/70 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#102c1c] transition-all hover:bg-white hover:border-[#1d6b3e] text-center"
            >
              <PhoneCall size={14} className="text-[#1d6b3e]" />
              <span>Call Us: {contactConfig.phone}</span>
            </a>
          </div>
        </div>

        {/* 4 Core Standards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STANDARDS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="group rounded-2xl border border-[#102c1c]/10 bg-white p-6 md:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all hover:border-[#1d6b3e]/40 hover:shadow-[0_8px_24px_rgba(29,107,62,0.08)]"
            >
              <div className="flex items-baseline justify-between">
                <div className="font-display text-3xl sm:text-4xl font-light text-[#102c1c] tracking-tight group-hover:text-[#1d6b3e] transition-colors">
                  {item.code}
                </div>
                <CheckCircle2 size={18} className="text-[#1d6b3e]/60 group-hover:text-[#1d6b3e] transition-colors" />
              </div>
              <div className="mt-3 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#1d6b3e]">
                {item.label}
              </div>
              <p className="mt-2 text-xs leading-5 text-[#5c6860]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TulasiStandardSection;
