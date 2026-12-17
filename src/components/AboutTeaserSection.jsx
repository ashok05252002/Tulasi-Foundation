import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, MapPin, ShieldCheck, UserCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { companyData } from '../data/companyData';
import TrackRecordSection from './TrackRecordSection';

const PILLARS = [
  {
    icon: MapPin,
    title: 'Rooted in Kanyakumari',
    detail: `Led by ${companyData.leadership.managingDirector.name}, Managing Director, from Kanyakumari district in southern Tamil Nadu.`,
  },
  {
    icon: ShieldCheck,
    title: 'Honest Dealing',
    detail: 'Known for transparent documentation, clear planning, and keeping our word with every buyer and landowner.',
  },
  {
    icon: UserCheck,
    title: 'Promises Delivered',
    detail: 'From DTCP-approved plots to finished villas, our own teams handle every stage with quality construction.',
  },
];

const ArchitecturalHouseOutline = () => {
  const shouldReduceMotion = useReducedMotion();

  const draw = (delay = 0) =>
    shouldReduceMotion
      ? { initial: false, animate: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, amount: 0.35 },
          transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <div className="mt-8 flex items-center gap-5 rounded-2xl border border-[#10291D]/10 bg-white/75 p-4 sm:p-5 backdrop-blur-sm">
      <svg
        viewBox="0 0 220 110"
        className="h-20 w-40 flex-shrink-0 sm:h-24 sm:w-48"
        fill="none"
        aria-hidden="true"
      >
        {/* Foundation baseline */}
        <motion.path
          d="M 10 96 L 210 96"
          stroke="#10291D"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeLinecap="round"
          {...draw(0)}
        />

        {/* Main Villa Structure */}
        <motion.path
          d="M 30 96 L 30 52 L 84 22 L 138 52 L 138 96"
          stroke="#257318"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(0.15)}
        />

        {/* Modern Flat-Roof Wing */}
        <motion.path
          d="M 138 62 L 190 62 L 190 96"
          stroke="#257318"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(0.3)}
        />

        {/* Roof Overhang Accent */}
        <motion.path
          d="M 22 56 L 84 18 L 146 56"
          stroke="#D6B563"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(0.42)}
        />

        {/* Doorway & Window */}
        <motion.path
          d="M 74 96 L 74 68 L 94 68 L 94 96 M 154 74 L 174 74 L 174 86 L 154 86 Z"
          stroke="#10291D"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(0.55)}
        />

        {/* Architectural Dimension Ticks */}
        <motion.path
          d="M 46 66 L 58 66 L 58 78 L 46 78 Z M 84 10 L 84 16 M 198 62 L 204 62 M 198 96 L 204 96"
          stroke="#D6B563"
          strokeWidth="1.3"
          strokeLinecap="round"
          {...draw(0.7)}
        />
      </svg>

      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#257318]">
          Crafted From The Ground Up
        </p>
        <p className="mt-1 text-xs leading-5 text-[#5c6860] sm:text-sm">
          Approved land, thoughtful architecture, and 50+ villas built with our own teams.
        </p>
      </div>
    </div>
  );
};

const AboutTeaserSection = () => {
  return (
    <section
      id="about"
      className="relative scroll-mt-28 md:scroll-mt-32 border-b border-[#102c1c]/10 bg-[#f7f4ed] px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24 lg:px-14"
    >

      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#257318]">
              ABOUT TULASI FOUNDATION
            </p>
            <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-light leading-[0.96] tracking-[-0.045em] text-[#10291D]">
              31 Years of
              <span className="block text-[#257318]">Building Trust.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#5c6860] md:text-lg">
              Tulasi Foundation brings {companyData.experienceYears} years of real estate experience to every project. From DTCP-approved plots to finished villas, our own teams handle every stage across land, layouts, and homes.
            </p>

            <ArchitecturalHouseOutline />

            <div className="mt-6 flex flex-wrap gap-2.5">
              {companyData.values.map((value) => (
                <span
                  key={value}
                  className="inline-flex items-center gap-2 rounded-full border border-[#10291D]/15 bg-white px-4 py-2 text-xs font-semibold text-[#10291D]"
                >
                  <CheckCircle2 size={14} className="text-[#257318]" />
                  {value}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 rounded-full bg-[#10291D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#257318]"
              >
                <span>Discover Our Story</span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#10291D]">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="flex items-start gap-4 rounded-2xl border border-[#10291D]/10 bg-white p-5 sm:p-6 shadow-[0_4px_20px_rgba(16,41,29,0.03)]"
                >
                  <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-[#E2EDDB] text-[#257318]">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-[#10291D]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#5c6860]">{item.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Reusable Track Record Strip */}
        <div className="mt-14 sm:mt-16">
          <TrackRecordSection />
        </div>
      </div>
    </section>
  );
};

export default AboutTeaserSection;
