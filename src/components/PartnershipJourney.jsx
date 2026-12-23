import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ClipboardCheck, FileSignature, Handshake, SearchCheck } from 'lucide-react';
import { partnershipJourneySteps } from '../data/partnershipData';

const STEP_ICONS = [ClipboardCheck, SearchCheck, Handshake, FileSignature];

const PartnershipJourney = ({ onCtaClick }) => {
  const shouldReduceMotion = useReducedMotion();

  const handleCta = () => {
    if (onCtaClick) {
      onCtaClick();
      return;
    }
    const el = document.querySelector('#landowner-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="partnership-journey"
      className="scroll-mt-28 bg-white px-6 py-20 md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#10291D]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#257318]">
              NEXT STEPS
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[0.98] tracking-[-0.04em] text-[#10291D]">
              How We Start Working Together
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#5c6860] md:text-base">
            A clear four-step process from sharing your land details to signing a written agreement.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="pointer-events-none absolute left-14 right-14 top-7 hidden h-[2px] bg-[#E2EDDB] lg:block">
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#257318] via-[#257318] to-[#D6B563]"
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {partnershipJourneySteps.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || ClipboardCheck;
              const isFinal = idx === partnershipJourneySteps.length - 1;

              return (
                <motion.div
                  key={item.step}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex flex-col"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className={`grid h-14 w-14 place-items-center rounded-full text-sm font-bold shadow-sm ${
                        isFinal
                          ? 'bg-[#D6B563] text-[#10291D]'
                          : 'bg-[#257318] text-white'
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <div
                    className={`flex-1 rounded-2xl border p-6 ${
                      isFinal
                        ? 'border-[#10291D] bg-[#10291D] text-white'
                        : 'border-[#10291D]/10 bg-[#F7F4ED]/70 text-[#10291D]'
                    }`}
                  >
                    <div
                      className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                        isFinal ? 'bg-white/10 text-[#D6B563]' : 'bg-white text-[#257318]'
                      }`}
                    >
                      <Icon size={19} />
                    </div>
                    <h3 className="font-display text-xl font-medium">{item.title}</h3>
                    <p
                      className={`mt-2 text-sm leading-6 ${
                        isFinal ? 'text-white/80' : 'text-[#5c6860]'
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#E2EDDB]/70 p-6 sm:flex-row sm:px-8">
          <p className="text-sm font-medium text-[#10291D]">
            Step 1 takes minutes: share your land location, extent, and title availability with our team.
          </p>
          <button
            type="button"
            onClick={handleCta}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#10291D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#257318] whitespace-nowrap sm:w-auto"
          >
            <span>Let&apos;s Talk About Your Land</span>
            <ArrowDown size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PartnershipJourney;

