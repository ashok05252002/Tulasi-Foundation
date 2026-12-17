import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { companyData } from '../data/companyData';

const StatNumber = ({ item }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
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
    const duration = 1200;
    let startTime = null;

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
      setDisplayValue(`${formatNumber(current)}${item.suffix}`);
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

  return <span ref={ref}>{displayValue}</span>;
};

const TrackRecordSection = ({ dark = false, showTurnover = companyData.showTurnover }) => {
  const items = showTurnover
    ? [
        ...companyData.trackRecord,
        {
          value: companyData.approximateTurnover,
          numeric: 350,
          suffix: ' cr',
          label: 'Approximate Turnover',
          detail: 'Sustained delivery across Kanyakumari district.',
        },
      ]
    : companyData.trackRecord;

  return (
    <div
      className={`rounded-[28px] border p-6 sm:p-8 lg:p-10 ${
        dark
          ? 'border-white/10 bg-[#10291D] text-white'
          : 'border-[#102c1c]/10 bg-white text-[#102c1c]'
      }`}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end border-current/10">
        <div>
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.26em] ${
              dark ? 'text-[#D6B563]' : 'text-[#257318]'
            }`}
          >
            Our Track Record
          </p>
          <h3 className="font-display mt-2 text-2xl font-light tracking-tight sm:text-3xl">
            Proven delivery in Kanyakumari
          </h3>
        </div>
        <p className={`max-w-md text-xs sm:text-sm ${dark ? 'text-white/70' : 'text-[#5c6860]'}`}>
          Consistent execution across residential layouts and custom villas, handled by our own teams.
        </p>
      </div>

      <div
        className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
          items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'
        }`}
      >
        {items.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`rounded-2xl border p-5 ${
              dark
                ? 'border-white/10 bg-white/[0.04]'
                : 'border-[#102c1c]/10 bg-[#F7F4ED]/65'
            }`}
          >
            <div
              className={`font-display text-3xl font-medium tracking-tight sm:text-4xl ${
                dark ? 'text-[#D6B563]' : 'text-[#10291D]'
              }`}
            >
              <StatNumber item={stat} />
            </div>
            <div
              className={`mt-2 text-xs font-semibold uppercase tracking-[0.14em] ${
                dark ? 'text-white/90' : 'text-[#257318]'
              }`}
            >
              {stat.label}
            </div>
            <p className={`mt-2 text-xs leading-5 ${dark ? 'text-white/65' : 'text-[#5c6860]'}`}>
              {stat.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TrackRecordSection;
