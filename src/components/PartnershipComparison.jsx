import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Handshake, KeyRound } from 'lucide-react';
import { partnershipComparisonRows } from '../data/partnershipData';

const PartnershipComparison = ({ onSelectModel }) => {
  const scrollToEnquiry = (modelLabel) => {
    if (onSelectModel) {
      onSelectModel(modelLabel);
    }
    const el = document.querySelector('#landowner-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="comparison"
      className="scroll-mt-28 bg-[#F7F4ED] px-6 py-20 md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#10291D]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#257318]">
              QUICK COMPARISON
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[0.98] tracking-[-0.04em] text-[#10291D]">
              Joint Venture or Outright Purchase?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#5c6860] md:text-base">
            We are ready for both models. Compare how ownership, returns, timelines, and responsibilities work under each option.
          </p>
        </div>

        {/* Desktop Table View */}
        <div className="hidden overflow-hidden rounded-[28px] border border-[#10291D]/10 bg-white shadow-[0_12px_40px_rgba(16,41,29,0.05)] md:block">
          <div className="grid grid-cols-[1.05fr_1fr_1fr]">
            <div className="border-b border-[#10291D]/10 bg-[#FAF8F4] p-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#5c6860]">
              Comparison Factor
            </div>
            <div className="border-b border-l border-[#10291D]/10 bg-[#257318] p-6 text-white">
              <div className="flex items-center gap-2 text-base font-semibold">
                <Handshake size={18} />
                <span>Joint Venture (JV)</span>
              </div>
            </div>
            <div className="border-b border-l border-[#10291D]/10 bg-[#10291D] p-6 text-white">
              <div className="flex items-center gap-2 text-base font-semibold">
                <KeyRound size={18} className="text-[#D6B563]" />
                <span>Outright Purchase</span>
              </div>
            </div>
          </div>

          {partnershipComparisonRows.map((row, idx) => (
            <div
              key={row.criterion}
              className={`grid grid-cols-[1.05fr_1fr_1fr] ${
                idx !== partnershipComparisonRows.length - 1 ? 'border-b border-[#10291D]/10' : ''
              }`}
            >
              <div className="bg-[#FAF8F4]/70 p-5 text-sm font-semibold text-[#10291D]">
                {row.criterion}
              </div>
              <div className="border-l border-[#10291D]/10 p-5 text-sm leading-6 text-[#3d5345]">
                {row.jv}
              </div>
              <div className="border-l border-[#10291D]/10 p-5 text-sm leading-6 text-[#3d5345]">
                {row.outright}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Stacked Comparison Cards (No horizontal scroll) */}
        <div className="space-y-4 md:hidden">
          {partnershipComparisonRows.map((row, idx) => (
            <motion.div
              key={row.criterion}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="rounded-2xl border border-[#10291D]/10 bg-white p-5 shadow-sm"
            >
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#10291D]">
                {row.criterion}
              </h3>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-[#E2EDDB]/55 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#257318]">
                    Joint Venture (JV)
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#10291D]">{row.jv}</p>
                </div>
                <div className="rounded-xl bg-[#10291D]/5 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10291D]">
                    Outright Purchase
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#3d5345]">{row.outright}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#10291D]/10 bg-white p-6">
          <p className="text-xs leading-5 text-[#5c6860] max-w-2xl">
            All legal, financial, and area-sharing terms are subject to site assessment and the final written agreement executed between the parties.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => scrollToEnquiry('Joint Venture')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#257318] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#10291D] sm:w-auto"
            >
              <span>Enquire for Joint Venture</span>
              <ArrowDown size={14} />
            </button>
            <button
              type="button"
              onClick={() => scrollToEnquiry('Outright Purchase')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#10291D]/20 bg-[#F7F4ED] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#10291D] transition-colors hover:border-[#10291D] sm:w-auto"
            >
              <span>Enquire for Outright Sale</span>
              <ArrowDown size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipComparison;

