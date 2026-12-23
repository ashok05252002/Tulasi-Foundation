import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { companyData } from '../data/companyData';

const TIMELINE_DATA = companyData.timelineMilestones;

const CompanyTimeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItem = TIMELINE_DATA[activeIndex];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TIMELINE_DATA.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + TIMELINE_DATA.length) % TIMELINE_DATA.length);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <section className="relative overflow-hidden bg-[#121614] py-24 text-white sm:py-32 lg:py-36">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#1d6b3e]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D6B563]">
            OUR JOURNEY
          </p>
          <h2 className="font-display mt-2 text-3xl font-light tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
            31 Years of Building in Real Estate
          </h2>
        </motion.div>

        <div className="mx-auto max-w-4xl overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#1a201c] shadow-[0_24px_70px_rgba(0,0,0,0.6)] border border-white/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <div className="relative aspect-[1616/568] w-full overflow-hidden bg-[#1a201c]">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  loading="lazy"
                  className="h-full w-full object-contain object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a201c]/20 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 sm:top-5 sm:left-5 rounded-full bg-black/55 px-3 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#D6B563] backdrop-blur-md border border-white/15">
                  {activeItem.badge}
                </span>
              </div>

              <div className="p-8 sm:p-12 text-center">
                <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                  {activeItem.title}
                </h3>
                <h4 className="mt-3 text-base sm:text-lg font-semibold text-[#86efac] tracking-wide">
                  {activeItem.subtitle}
                </h4>
                <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#b2beb6]">
                  {activeItem.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center items-center gap-4">
          <button
            onClick={handlePrev}
            aria-label="Previous Milestone"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#102c1c] shadow-lg transition-all hover:bg-[#86efac] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#86efac]"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next Milestone"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#102c1c] shadow-lg transition-all hover:bg-[#86efac] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#86efac]"
          >
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="mt-14 sm:mt-16">
          <div className="no-scrollbar overflow-x-auto px-2 py-3">
            <div className="relative mx-auto grid min-w-[540px] max-w-3xl grid-cols-3 items-end gap-4 sm:min-w-0 sm:gap-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[16.666%] bottom-4 h-[3px] translate-y-1/2 rounded-full bg-white/25"
              />

              {TIMELINE_DATA.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-current={isActive ? 'step' : undefined}
                    className="group relative z-10 flex flex-col items-center justify-end rounded-xl px-2 pt-2 pb-0 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B563]"
                  >
                    <span
                      className={`mb-5 sm:mb-6 whitespace-nowrap text-sm sm:text-base lg:text-[17px] tracking-[0.015em] transition-colors duration-300 ${
                        isActive
                          ? 'font-semibold text-[#D6B563]'
                          : 'font-medium text-white/80 group-hover:text-white'
                      }`}
                    >
                      {item.title}
                    </span>

                    <div className="flex h-8 w-full items-center justify-center">
                      <span
                        className={`block rounded-full border-2 border-[#121614] transition-all duration-300 ${
                          isActive
                            ? 'h-5 w-5 sm:h-[22px] sm:w-[22px] bg-[#D6B563] ring-4 ring-[#D6B563]/30 shadow-[0_0_16px_rgba(214,181,99,0.55)]'
                            : 'h-4 w-4 sm:h-[18px] sm:w-[18px] bg-[#b8c4bc] ring-2 ring-white/25 group-hover:bg-white group-hover:ring-white/50'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyTimeline;
