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
    variant: 'light',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Dealing',
    detail: 'Known for transparent documentation, clear planning, and keeping our word with every buyer and landowner.',
    variant: 'sage',
  },
  {
    icon: UserCheck,
    title: 'Promises Delivered',
    detail: 'From DTCP-approved plots to finished villas, our own teams handle every stage with quality construction.',
    variant: 'dark',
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
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative mt-8 overflow-hidden rounded-[26px] bg-gradient-to-br from-white via-[#fdfcf8] to-[#eff4eb] p-5 shadow-[0_14px_40px_rgba(16,41,29,0.06)] ring-1 ring-[#10291D]/[0.08] sm:p-6"
    >
      {/* Subtle organic curve wash inside showcase panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#1d6b3e]/[0.05] blur-2xl"
      />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex flex-shrink-0 items-center justify-center rounded-2xl bg-[#f3f6ef] px-4 py-3 ring-1 ring-[#10291D]/[0.06]">
          <svg
            viewBox="0 0 220 110"
            className="h-auto w-full max-w-[192px] sm:h-24 sm:w-48"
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
        </div>

        <div className="min-w-0">
          <div className="mb-2.5 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#D6B563] to-[#D6B563]/20" />
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#1d6b3e]">
            Crafted From The Ground Up
          </p>
          <p className="mt-1.5 text-xs leading-6 text-[#5c6860] sm:text-sm">
            Approved land, thoughtful architecture, and 50+ villas built with our own teams.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const AboutTeaserSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative scroll-mt-28 md:scroll-mt-32 overflow-hidden border-b border-[#102c1c]/10 bg-[#f7f4ed] px-5 pb-14 pt-14 sm:px-6 sm:pb-16 sm:pt-16 md:px-10 md:pb-24 md:pt-24 lg:px-14"
    >
      {/* Subtle organic landscape contours & soft atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#1d6b3e]/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-28 h-96 w-96 rounded-full bg-[#D6B563]/[0.07] blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] w-full opacity-60"
        preserveAspectRatio="none"
      >
        <path
          d="M-60 280 C 260 190, 540 340, 880 230 C 1140 145, 1320 210, 1500 130"
          stroke="#1d6b3e"
          strokeOpacity="0.06"
          strokeWidth="1.25"
        />
        <path
          d="M-40 320 C 310 240, 620 380, 960 270 C 1210 190, 1350 245, 1510 185"
          stroke="#D6B563"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14 xl:gap-16">
          {/* Left Column */}
          <div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 inline-flex items-center gap-2.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6B563]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#257318]">
                ABOUT TULASI FOUNDATION
              </p>
            </motion.div>

            <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-light leading-[0.96] tracking-[-0.045em] text-[#10291D]">
              31 Years of
              <span className="block text-[#257318]">Building Trust.</span>
            </h2>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-7 text-[#5c6860] md:text-lg md:leading-8"
            >
              Tulasi Foundation brings {companyData.experienceYears} years of real estate experience to every project. From DTCP-approved plots to finished villas, our own teams handle every stage across land, layouts, and homes.
            </motion.p>

            <ArchitecturalHouseOutline />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex flex-wrap gap-2.5"
            >
              {companyData.values.map((value) => (
                <span
                  key={value}
                  className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#10291D] shadow-[0_4px_14px_rgba(16,41,29,0.04)] ring-1 ring-[#10291D]/[0.08] transition-all duration-300 hover:bg-white hover:ring-[#D6B563]/65"
                >
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-[#e5efe0] text-[#1d6b3e]">
                    <CheckCircle2 size={11} />
                  </span>
                  {value}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8"
            >
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 rounded-full bg-[#10291D] py-2.5 pl-6 pr-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_10px_28px_rgba(16,41,29,0.16)] transition-all duration-300 hover:bg-[#19452f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f4ed]"
              >
                <span>Discover Our Story</span>
                <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-white/15 text-[#E5C675] transition-colors duration-300 group-hover:bg-[#D6B563] group-hover:text-[#10291D]">
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 ease-out group-hover:-translate-y-6 group-hover:translate-x-6"
                  />
                  <ArrowUpRight
                    size={14}
                    className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
                  />
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Three Distinctive Architectural Information Panels */}
          <div className="space-y-4 sm:space-y-5">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              const isDark = item.variant === 'dark';
              const isSage = item.variant === 'sage';

              const panelClasses = isDark
                ? 'bg-gradient-to-br from-[#10291D] to-[#173b29] text-white shadow-[0_18px_44px_rgba(16,41,29,0.16)] ring-1 ring-[#10291D] hover:-translate-y-0.5 hover:shadow-[0_22px_50px_rgba(16,41,29,0.22)]'
                : isSage
                  ? 'bg-gradient-to-br from-[#eef4ea] to-[#e4ede0] text-[#10291D] shadow-[0_12px_32px_rgba(16,41,29,0.05)] ring-1 ring-[#1d6b3e]/15 hover:-translate-y-0.5 hover:ring-[#1d6b3e]/30'
                  : 'bg-white text-[#10291D] shadow-[0_12px_34px_rgba(16,41,29,0.055)] ring-1 ring-[#10291D]/[0.07] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(16,41,29,0.08)] hover:ring-[#1d6b3e]/25';

              const iconVesselClasses = isDark
                ? 'bg-[#1d4b33] text-[#E5C675] ring-1 ring-[#D6B563]/40 group-hover:bg-[#D6B563] group-hover:text-[#10291D] group-hover:ring-[#D6B563]'
                : isSage
                  ? 'bg-[#1d6b3e] text-[#f7f4ed] shadow-sm group-hover:bg-[#10291D]'
                  : 'bg-gradient-to-br from-[#e7f0e2] to-[#d5e7ce] text-[#1d6b3e] ring-1 ring-[#1d6b3e]/15 group-hover:bg-[#10291D] group-hover:from-[#10291D] group-hover:to-[#10291D] group-hover:text-[#E5C675]';

              return (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 sm:p-7 ${panelClasses}`}
                >
                  {/* Subtle botanical glow inside top-right corner */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-xl transition-opacity duration-300 ${
                      isDark
                        ? 'bg-[#D6B563]/[0.1] group-hover:opacity-100'
                        : 'bg-[#1d6b3e]/[0.05] group-hover:bg-[#D6B563]/[0.12]'
                    }`}
                  />

                  <div className="relative flex items-start gap-4 sm:gap-5">
                    <span
                      className={`grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl transition-all duration-300 sm:h-14 sm:w-14 ${iconVesselClasses}`}
                    >
                      <Icon size={21} strokeWidth={1.75} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`font-display text-xl font-medium tracking-[-0.015em] sm:text-[1.35rem] ${
                          isDark ? 'text-white' : 'text-[#10291D]'
                        }`}
                      >
                        {item.title}
                      </h3>

                      <div
                        className={`my-2.5 h-px w-10 transition-all duration-300 group-hover:w-16 ${
                          isDark
                            ? 'bg-gradient-to-r from-[#D6B563]/85 to-transparent'
                            : 'bg-gradient-to-r from-[#D6B563] via-[#D6B563]/45 to-transparent'
                        }`}
                      />

                      <p
                        className={`text-sm leading-6 ${
                          isDark ? 'text-white/80' : 'text-[#5c6860]'
                        }`}
                      >
                        {item.detail}
                      </p>
                    </div>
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
