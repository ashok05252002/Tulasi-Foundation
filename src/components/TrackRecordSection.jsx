import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { companyData } from '../data/companyData';

const StatNumber = ({ item }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion ? item.value : '0'
  );

  useEffect(() => {
    if (!inView) return undefined;
    if (shouldReduceMotion) {
      setDisplayValue(item.value);
      return undefined;
    }

    let frameId;
    const duration = 1250;
    let startTime = null;
    const inlineSuffix = item.value.endsWith(item.suffix) ? item.suffix : '';

    const formatNumber = (num) => {
      if (item.numeric >= 100000) {
        return num.toLocaleString('en-IN');
      }
      return String(num);
    };

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * item.numeric);
      setDisplayValue(`${formatNumber(current)}${inlineSuffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(item.value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [inView, item, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
    </span>
  );
};

const TrackRecordSection = ({ dark = false, showTurnover = companyData.showTurnover }) => {
  const shouldReduceMotion = useReducedMotion();

  const [experienceStat, projectsStat, villasStat, sqftStat] = companyData.trackRecord;
  const turnoverStat = showTurnover
    ? {
        value: companyData.approximateTurnover,
        numeric: 350,
        suffix: ' cr',
        label: 'Approximate Turnover',
        detail: 'Sustained delivery across Kanyakumari district.',
      }
    : null;

  const hairline = dark ? 'border-white/15' : 'border-[#10291D]/12';
  const mutedText = dark ? 'text-white/65' : 'text-[#5c6860]';
  const accentText = dark ? 'text-[#D6B563]' : 'text-[#1d6b3e]';
  const numberText = dark
    ? 'text-[#F7F4ED] group-hover:text-[#D6B563]'
    : 'text-[#10291D] group-hover:text-[#1d6b3e]';
  const ruleAccent = dark ? 'bg-[#D6B563]' : 'bg-[#1d6b3e]';

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <div
      className={`border-y px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 ${hairline} ${
        dark ? 'bg-[#10291D] text-[#F7F4ED]' : 'bg-[#fbf9f4] text-[#10291D]'
      }`}
    >
      {/* Editorial Section Header */}
      <div
        className={`flex flex-col justify-between gap-5 border-b pb-8 sm:pb-10 lg:flex-row lg:items-end ${hairline}`}
      >
        <div>
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${accentText}`}
          >
            OUR TRACK RECORD
          </p>
          <h3 className="font-editorial mt-2.5 text-[clamp(1.85rem,3.4vw,2.85rem)] font-normal leading-[1.08] tracking-[-0.02em]">
            Proven delivery in Kanyakumari
          </h3>
        </div>

        <p className={`max-w-md text-sm leading-6 ${mutedText}`}>
          Consistent execution across residential layouts and custom villas, handled by our own teams.
        </p>
      </div>

      {/* Asymmetrical Editorial Statistics Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.45fr]">
        {/* Primary Anchor Figure: 31 */}
        <motion.div
          {...fadeUp(0)}
          className={`group flex flex-col justify-between border-b py-8 lg:border-b-0 lg:border-r lg:py-10 lg:pr-12 xl:pr-16 ${hairline}`}
        >
          <div>
            <div
              className={`font-display text-[clamp(4rem,7vw,6.25rem)] font-light leading-[0.9] tracking-[-0.05em] transition-colors duration-300 ${numberText}`}
            >
              <StatNumber item={experienceStat} />
            </div>

            <div
              className={`mt-5 h-px w-8 transition-all duration-300 group-hover:w-14 ${ruleAccent}`}
            />

            <p
              className={`mt-4 text-xs font-semibold uppercase tracking-[0.2em] ${accentText}`}
            >
              {experienceStat.label}
            </p>
          </div>

          <p className={`mt-4 max-w-xs text-sm leading-6 ${mutedText}`}>
            {experienceStat.detail}
          </p>
        </motion.div>

        {/* Supporting Figures Grid: 5, 50+ above 10,23,600 */}
        <div className="flex flex-col">
          {/* Upper Row: 5 & 50+ */}
          <div className={`grid grid-cols-1 border-b sm:grid-cols-2 ${hairline}`}>
            {[projectsStat, villasStat].map((stat, idx) => (
              <motion.div
                key={stat.label}
                {...fadeUp(0.08 * (idx + 1))}
                className={`group py-8 lg:py-9 ${
                  idx === 0
                    ? `border-b sm:border-b-0 sm:pr-8 lg:pl-12 lg:pr-10 ${hairline}`
                    : `sm:border-l sm:pl-8 lg:pl-10 ${hairline}`
                }`}
              >
                <div
                  className={`font-display text-[clamp(2.65rem,4.2vw,3.75rem)] font-light leading-[0.95] tracking-[-0.04em] transition-colors duration-300 ${numberText}`}
                >
                  <StatNumber item={stat} />
                </div>

                <div
                  className={`mt-4 h-px w-6 transition-all duration-300 group-hover:w-12 ${ruleAccent}`}
                />

                <p
                  className={`mt-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${accentText}`}
                >
                  {stat.label}
                </p>

                <p className={`mt-2.5 max-w-xs text-xs leading-5 sm:text-sm sm:leading-6 ${mutedText}`}>
                  {stat.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Lower Row: 10,23,600 (plus optional turnover if enabled) */}
          <div
            className={`grid grid-cols-1 ${
              turnoverStat ? 'sm:grid-cols-2' : ''
            }`}
          >
            {[sqftStat, ...(turnoverStat ? [turnoverStat] : [])].map((stat, idx) => (
              <motion.div
                key={stat.label}
                {...fadeUp(0.24 + idx * 0.08)}
                className={`group pt-8 pb-2 lg:py-9 ${
                  idx === 0
                    ? 'lg:pl-12'
                    : `mt-8 border-t pt-8 sm:mt-0 sm:border-l sm:border-t-0 sm:pl-8 lg:pl-10 ${hairline}`
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                  <div>
                    <div
                      className={`font-display text-[clamp(2.65rem,4.6vw,4.15rem)] font-light leading-[0.95] tracking-[-0.04em] transition-colors duration-300 ${numberText}`}
                    >
                      <StatNumber item={stat} />
                    </div>

                    <div
                      className={`mt-4 h-px w-8 transition-all duration-300 group-hover:w-14 ${ruleAccent}`}
                    />

                    <p
                      className={`mt-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${accentText}`}
                    >
                      {stat.label}
                    </p>
                  </div>

                  <p className={`max-w-xs text-xs leading-5 sm:pb-0.5 sm:text-sm sm:leading-6 ${mutedText}`}>
                    {stat.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackRecordSection;
