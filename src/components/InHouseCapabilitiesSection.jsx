import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  Camera,
  Compass,
  HardHat,
  KeyRound,
  Sofa,
  Tv,
} from 'lucide-react';
import { companyData } from '../data/companyData';

const CAPABILITY_ICONS = [Compass, HardHat, Sofa, Camera, Tv, KeyRound];

const InHouseCapabilitiesSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      className="scroll-mt-28 md:scroll-mt-32 bg-[#F7F4ED] px-6 py-20 md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#10291D]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#257318]">
              COMPLETE CAPABILITY
            </p>
            <h2 className="font-display text-[clamp(2.3rem,4.8vw,4.4rem)] font-light leading-[0.96] tracking-[-0.045em] text-[#10291D]">
              Design to Delivery,
              <span className="block text-[#257318]">Under One Roof.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#5c6860] md:text-base">
            Every stage is handled by our own people — from architectural planning and construction to interiors, surveillance, audio-visual setups, and final handover.
          </p>
        </div>

        {/* Responsive Asymmetric Bento-Grid */}
        <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          {/* Featured Statistics Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-[28px] bg-[#10291D] p-8 text-white shadow-[0_20px_50px_rgba(16,41,29,0.18)]"
          >
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#D6B563]">
                <Building2 size={24} />
              </div>
              <div className="font-display mt-8 text-6xl font-medium tracking-tight text-[#D6B563] sm:text-7xl">
                {companyData.villasBuiltDisplay}
              </div>
              <p className="mt-2 text-lg font-semibold tracking-wide text-white">villas built</p>
            </div>

            <p className="mt-8 border-t border-white/15 pt-6 text-sm leading-6 text-white/80">
              With our own experienced architecture team and in-house CCTV and home theatre solutions: every stage handled by our own people, from design to handover.
            </p>
          </motion.div>

          {/* 6 Capabilities Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {companyData.inHouseCapabilities.map((item, idx) => {
              const Icon = CAPABILITY_ICONS[idx] || Compass;
              const isHandover = idx === companyData.inHouseCapabilities.length - 1;

              return (
                <motion.div
                  key={item.number}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                    isHandover
                      ? 'border-[#257318] bg-[#257318] text-white shadow-[0_14px_34px_rgba(37,115,24,0.22)]'
                      : 'border-[#10291D]/10 bg-white text-[#10291D] hover:border-[#257318]/40 hover:shadow-[0_12px_28px_rgba(16,41,29,0.06)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl ${
                        isHandover
                          ? 'bg-white text-[#257318]'
                          : 'bg-[#E2EDDB] text-[#257318]'
                      }`}
                    >
                      <Icon size={19} />
                    </span>
                    <span
                      className={`text-xs font-semibold tracking-[0.2em] ${
                        isHandover ? 'text-white/80' : 'text-[#5c6860]'
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>

                  <div className="mt-7">
                    <h3 className="font-display text-xl font-medium">{item.title}</h3>
                    <p
                      className={`mt-1.5 text-sm leading-6 ${
                        isHandover ? 'text-white/85' : 'text-[#5c6860]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InHouseCapabilitiesSection;
