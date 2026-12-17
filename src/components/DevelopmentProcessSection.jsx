import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, FileCheck2, Hammer, Home, MapPin } from 'lucide-react';
import { companyData } from '../data/companyData';

const STAGE_ICONS = [MapPin, FileCheck2, Hammer, Home];

const DevelopmentProcessSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="scroll-mt-28 md:scroll-mt-32 border-y border-[#10291D]/10 bg-[#F7F4ED] px-6 py-20 md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#10291D]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#257318]">
              WHAT WE FOCUS ON
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[0.98] tracking-[-0.04em] text-[#10291D]">
              Approvals First.
              <span className="block text-[#257318]">Quality Construction Next.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#5c6860] md:text-base">
            Every Tulasi Foundation development follows a clear, approval-led sequence so buyers and landowners have certainty at every stage.
          </p>
        </div>

        {/* Desktop Horizontal Process / Mobile Vertical Timeline */}
        <div className="relative rounded-[28px] border border-[#10291D]/10 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(16,41,29,0.04)]">
          {/* Desktop Animated Connecting Line */}
          <div className="pointer-events-none absolute left-16 right-16 top-[78px] hidden h-[2px] bg-[#E2EDDB] lg:block">
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#257318] via-[#257318] to-[#D6B563]"
            />
          </div>

          {/* Mobile Vertical Connecting Line */}
          <div className="pointer-events-none absolute bottom-12 left-[45px] top-12 w-[2px] bg-[#E2EDDB] lg:hidden" />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {companyData.developmentProcess.map((stage, index) => {
              const Icon = STAGE_ICONS[index] || MapPin;
              const isHighlight = index === 1 || index === 2;

              return (
                <motion.div
                  key={stage.step}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-start gap-5 lg:flex-col lg:items-start lg:gap-4"
                >
                  <div
                    className={`relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border shadow-sm ${
                      isHighlight
                        ? 'border-[#257318] bg-[#257318] text-white'
                        : 'border-[#10291D]/15 bg-[#E2EDDB] text-[#10291D]'
                    }`}
                  >
                    <Icon size={22} />
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#257318]">
                      Stage {stage.step}
                    </span>
                    <h3 className="font-display mt-1 text-xl font-medium text-[#10291D] sm:text-2xl">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#5c6860]">{stage.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Supporting Benefits for Buyers & Landowners */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#10291D]/10 bg-white p-6 sm:p-7">
            <h3 className="font-display text-xl font-medium text-[#10291D]">DTCP Approval</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5c6860]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#257318]" />
                <span>
                  <strong className="font-semibold text-[#10291D]">Buyers:</strong> clear planning, documented compliance, and easier bank financing.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#257318]" />
                <span>
                  <strong className="font-semibold text-[#10291D]">Landowners:</strong> a developer that handles statutory approvals properly.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#10291D]/10 bg-white p-6 sm:p-7">
            <h3 className="font-display text-xl font-medium text-[#10291D]">Quality Construction</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5c6860]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#257318]" />
                <span>A legally sound plot or finished home, built on approved land.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#257318]" />
                <span>Everything handled by a single, trusted developer from start to handover.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentProcessSection;
