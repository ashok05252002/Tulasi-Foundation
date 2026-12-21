import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Handshake,
  IndianRupee,
  KeyRound,
  MapPin,
  PieChart,
  ShieldCheck,
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PartnershipComparison from '../components/PartnershipComparison';
import PartnershipJourney from '../components/PartnershipJourney';
import LandownerEnquiryForm from '../components/LandownerEnquiryForm';
import { partnershipModels, whyPartnerReasons } from '../data/partnershipData';

const STEP_NUMBERS = ['01', '02', '03'];

<<<<<<< HEAD
const HANDSHAKE_PATHS = [
  'm11 17 2 2a1 1 0 1 0 3-3',
  'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
  'm21 3 1 11h-2',
  'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
  'M3 4h8',
];

const AnimatedHandshakeIcon = ({ reduceMotion }) => {
  if (reduceMotion) {
    return <Handshake size={21} strokeWidth={1.65} />;
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {HANDSHAKE_PATHS.map((d, idx) => (
        <motion.path
          key={d}
          d={d}
          initial={{ pathLength: 0.15, opacity: 0.45 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: 0.75,
            delay: 0.08 + idx * 0.07,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
    </svg>
  );
};

=======
>>>>>>> 7e7fd09 (Improve Joint Venture and Outright Purchase UI in PartnershipPage)
const MODEL_UI_CONFIG = {
  'joint-venture': {
    headerIcon: Handshake,
    stageIcons: [MapPin, Building2, PieChart],
<<<<<<< HEAD
    cardSurfaces: [
      'border-[#10291D]/12 bg-[#FAF8F2] text-[#10291D] hover:border-[#1F5B3B]/45 hover:shadow-[0_14px_32px_rgba(16,41,29,0.06)]',
      'border-[#0F2A1E] bg-[#0F2A1E] text-[#FAF8F2] hover:border-[#2C7A52]/70 hover:shadow-[0_16px_38px_rgba(15,42,30,0.22)]',
      'border-[#1F5B3B]/18 bg-[#EAEFE7] text-[#10291D] hover:border-[#1F5B3B]/50 hover:shadow-[0_14px_32px_rgba(16,41,29,0.07)]',
    ],
    iconBoxes: [
      'border-[#1F5B3B]/15 bg-[#E6EEE2] text-[#1F5B3B] group-hover:border-[#1F5B3B]/45 group-hover:bg-[#1F5B3B] group-hover:text-white',
      'border-white/15 bg-white/[0.08] text-[#D6B563] group-hover:border-[#2C7A52]/65 group-hover:bg-[#1F5B3B]/55 group-hover:text-[#F0DC9C]',
      'border-[#10291D]/12 bg-[#10291D] text-[#D6B563] group-hover:border-[#1F5B3B] group-hover:bg-[#1F5B3B] group-hover:text-white',
    ],
    stepTones: [
      'text-[#1F5B3B]/65 group-hover:text-[#1F5B3B]',
      'text-[#D6B563]/80 group-hover:text-[#E5C675]',
      'text-[#1F5B3B]/70 group-hover:text-[#1F5B3B]',
    ],
    labelTones: ['text-[#1F5B3B]', 'text-[#D6B563]', 'text-[#1F5B3B]'],
    detailTones: ['text-[#4E5D53]', 'text-[#FAF8F2]/80', 'text-[#4A5A50]'],
=======
    stepBadges: [
      'border-[#10291D]/15 bg-[#FAF7F0] text-[#10291D]',
      'border-[#10291D] bg-[#10291D] text-[#E5C675]',
      'border-[#1d6b3e]/25 bg-[#EBF2E7] text-[#10291D]',
    ],
    cardSurfaces: [
      'border-[#10291D]/12 bg-[#FAF7F0] text-[#10291D] hover:border-[#1d6b3e]/35 hover:shadow-[0_12px_30px_rgba(16,41,29,0.06)]',
      'border-[#10291D] bg-[#10291D] text-white hover:border-[#D6B563]/45 hover:shadow-[0_14px_34px_rgba(16,41,29,0.18)]',
      'border-[#1d6b3e]/20 bg-[#EBF2E7] text-[#10291D] hover:border-[#1d6b3e]/40 hover:shadow-[0_12px_30px_rgba(16,41,29,0.07)]',
    ],
    iconBoxes: [
      'border-[#1d6b3e]/15 bg-[#E5EFE0] text-[#1d6b3e] group-hover:border-[#1d6b3e]/35',
      'border-white/15 bg-white/10 text-[#E5C675] group-hover:border-[#D6B563]/50',
      'border-[#10291D]/15 bg-[#10291D] text-[#E5C675]',
    ],
    labelTones: ['text-[#1d6b3e]', 'text-[#D6B563]', 'text-[#1d6b3e]'],
    detailTones: ['text-[#526057]', 'text-white/80', 'text-[#526057]'],
>>>>>>> 7e7fd09 (Improve Joint Venture and Outright Purchase UI in PartnershipPage)
    mobileStepTones: ['text-[#10291D]/45', 'text-[#D6B563]', 'text-[#10291D]/45'],
  },
  'outright-purchase': {
    headerIcon: KeyRound,
    stageIcons: [MapPin, ClipboardCheck, IndianRupee],
    stepBadges: [
      'border-[#10291D]/15 bg-[#FAF7F0] text-[#10291D]',
      'border-[#10291D] bg-[#10291D] text-[#E5C675]',
      'border-[#1B5631] bg-[#1B5631] text-[#F4DF9E]',
    ],
    cardSurfaces: [
      'border-[#10291D]/12 bg-[#FAF7F0] text-[#10291D] hover:border-[#1d6b3e]/35 hover:shadow-[0_12px_30px_rgba(16,41,29,0.06)]',
      'border-[#10291D] bg-[#10291D] text-white hover:border-[#D6B563]/45 hover:shadow-[0_14px_34px_rgba(16,41,29,0.18)]',
      'border-[#1B5631] bg-[#1B5631] text-white hover:border-[#E5C675]/50 hover:shadow-[0_14px_34px_rgba(27,86,49,0.2)]',
    ],
    iconBoxes: [
      'border-[#1d6b3e]/15 bg-[#E5EFE0] text-[#1d6b3e] group-hover:border-[#1d6b3e]/35',
      'border-white/15 bg-white/10 text-[#E5C675] group-hover:border-[#D6B563]/50',
      'border-[#E5C675]/35 bg-white/10 text-[#F4DF9E] group-hover:border-[#E5C675]/60',
    ],
    labelTones: ['text-[#1d6b3e]', 'text-[#D6B563]', 'text-[#D8EAD0]'],
    detailTones: ['text-[#526057]', 'text-white/80', 'text-white/85'],
    mobileStepTones: ['text-[#10291D]/45', 'text-[#D6B563]', 'text-[#D8EAD0]'],
  },
};

const PartnershipPage = () => {
  const [selectedModel, setSelectedModel] = useState('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'Partner With Us | Tulasi Foundation';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#10291D]">
      <Header />

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-[#10291D] px-6 pb-20 pt-36 text-white md:px-10 md:pb-24 md:pt-44 lg:px-14">
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <img
              src="/photos/project.png"
              alt="Aerial landscape for land partnership"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#10291D]/85 via-[#10291D]/80 to-[#10291D]" />

          <div className="relative z-10 mx-auto max-w-[1500px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6B563]/40 bg-[#D6B563]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D6B563]">
                <Handshake size={14} />
                LANDOWNER PARTNERSHIPS
              </span>

              <h1 className="font-display mt-6 text-[clamp(2.8rem,6.5vw,5.8rem)] font-light leading-[0.94] tracking-[-0.05em]">
                Your Land. Our Expertise.
                <span className="block text-[#D6B563]">
                  Shared Possibilities.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 md:text-lg">
                With 31 years of real estate experience and DTCP approval expertise, Tulasi Foundation partners with landowners in Kanyakumari and Chennai through flexible Joint Venture and Outright Purchase models.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#landowner-enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D6B563] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#10291D] transition-all hover:bg-white"
                >
                  <span>Share Your Land Details</span>
                  <ArrowDown size={14} />
                </a>
                <a
                  href="#partnership-models"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-white/10"
                >
                  <span>Explore Models</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. PARTNERSHIP OPTIONS: JOINT VENTURE & OUTRIGHT PURCHASE */}
        <section
          id="partnership-models"
          className="scroll-mt-28 px-6 py-20 md:px-10 md:py-24 lg:px-14"
        >
          <div className="mx-auto max-w-[1500px] space-y-12">
            {partnershipModels.map((model) => {
              const ui = MODEL_UI_CONFIG[model.id] || MODEL_UI_CONFIG['joint-venture'];
              const Icon = ui.headerIcon;
<<<<<<< HEAD
              const isJointVenture = model.id === 'joint-venture';
              const bottomPanels = [
                { key: 'bestFor', label: 'Best for:', text: model.bestFor, PanelIcon: CheckCircle2 },
                { key: 'benefit', label: 'Benefit:', text: model.benefit, PanelIcon: ShieldCheck },
              ];
=======
>>>>>>> 7e7fd09 (Improve Joint Venture and Outright Purchase UI in PartnershipPage)

              return (
                <motion.div
                  key={model.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
<<<<<<< HEAD
                  className={`overflow-x-clip border border-[#10291D]/10 bg-white p-7 sm:p-10 lg:p-12 ${
                    isJointVenture
                      ? 'rounded-[24px] shadow-[0_12px_36px_rgba(16,41,29,0.04)]'
                      : 'rounded-[28px] shadow-[0_14px_42px_rgba(16,41,29,0.045)]'
                  }`}
                >
                  {/* Header */}
                  <div
                    className={`flex flex-col justify-between gap-5 border-b border-[#10291D]/10 md:flex-row md:items-end ${
                      isJointVenture ? 'group/jvheader pb-8' : 'pb-7'
                    }`}
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1F5B3B]">
                        {model.badge}
                      </span>
                      <h2
                        className={`font-display mt-2.5 flex items-center gap-3.5 text-3xl font-light tracking-[-0.03em] text-[#10291D] ${
                          isJointVenture ? 'sm:text-[2.35rem]' : 'sm:text-4xl'
                        }`}
                      >
                        <span
                          className={`grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl border border-[#1F5B3B]/15 bg-[#EAF2E5] text-[#1F5B3B] ${
                            isJointVenture
                              ? 'transition-colors duration-300 group-hover/jvheader:border-[#1F5B3B]/45 group-hover/jvheader:bg-[#1F5B3B] group-hover/jvheader:text-white'
                              : ''
                          }`}
                        >
                          {isJointVenture ? (
                            <AnimatedHandshakeIcon reduceMotion={shouldReduceMotion} />
                          ) : (
                            <Icon size={21} strokeWidth={1.65} />
                          )}
=======
                  className="rounded-[28px] border border-[#10291D]/10 bg-white p-7 sm:p-10 lg:p-12 shadow-[0_14px_42px_rgba(16,41,29,0.045)]"
                >
                  {/* Header */}
                  <div className="flex flex-col justify-between gap-5 border-b border-[#10291D]/10 pb-7 md:flex-row md:items-end">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1d6b3e]">
                        {model.badge}
                      </span>
                      <h2 className="font-display mt-2.5 flex items-center gap-3.5 text-3xl font-light tracking-[-0.03em] text-[#10291D] sm:text-4xl">
                        <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl border border-[#1d6b3e]/15 bg-[#EAF2E5] text-[#1d6b3e]">
                          <Icon size={21} strokeWidth={1.65} />
>>>>>>> 7e7fd09 (Improve Joint Venture and Outright Purchase UI in PartnershipPage)
                        </span>
                        <span>{model.title}</span>
                      </h2>
                    </div>
<<<<<<< HEAD
                    <p
                      className={`max-w-md text-sm md:text-base ${
                        isJointVenture
                          ? 'leading-[1.65] text-[#4E5D53]'
                          : 'leading-6 text-[#5c6860]'
                      }`}
                    >
=======
                    <p className="max-w-md text-sm leading-6 text-[#5c6860] md:text-base">
>>>>>>> 7e7fd09 (Improve Joint Venture and Outright Purchase UI in PartnershipPage)
                      {model.summary}
                    </p>
                  </div>

<<<<<<< HEAD
                  {/* Desktop Connected Step Track (Outright Purchase) */}
                  {!isJointVenture && (
                    <div className="relative mt-8 mb-4 hidden grid-cols-3 gap-6 md:grid">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-[16.666%] top-1/2 h-px -translate-y-1/2 bg-[#10291D]/15"
                      />
                      {STEP_NUMBERS.map((stepNum, sIdx) => (
                        <div key={stepNum} className="relative z-10 flex justify-center">
                          <span
                            className={`inline-flex items-center justify-center rounded-full border px-3.5 py-1 text-[11px] font-semibold tracking-[0.22em] transition-colors duration-300 ${ui.stepBadges[sIdx]}`}
                          >
                            {stepNum}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Three-Column Partnership Cards */}
                  <div
                    className={
                      isJointVenture
                        ? 'relative mt-8 grid gap-0 md:grid-cols-3 md:gap-6 lg:gap-7'
                        : 'mt-8 grid gap-5 md:mt-0 md:grid-cols-3 lg:gap-6'
                    }
                  >
                    {isJointVenture && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-[16.666%] top-[3.375rem] z-0 hidden h-px bg-[#10291D]/12 md:block"
                        />
                        <motion.div
                          aria-hidden="true"
                          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.35 }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.85,
                            delay: shouldReduceMotion ? 0 : 0.15,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="pointer-events-none absolute inset-x-[16.666%] top-[3.375rem] z-0 hidden h-px origin-left bg-[#1F5B3B]/45 md:block"
                        />
                      </>
                    )}

=======
                  {/* Desktop Connected 01 · 02 · 03 Step Track */}
                  <div className="relative mt-8 mb-4 hidden grid-cols-3 gap-6 md:grid">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-[16.666%] top-1/2 h-px -translate-y-1/2 bg-[#10291D]/15"
                    />
                    {STEP_NUMBERS.map((stepNum, sIdx) => (
                      <div key={stepNum} className="relative z-10 flex justify-center">
                        <span
                          className={`inline-flex items-center justify-center rounded-full border px-3.5 py-1 text-[11px] font-semibold tracking-[0.22em] transition-colors duration-300 ${ui.stepBadges[sIdx]}`}
                        >
                          {stepNum}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Three-Column Partnership Cards */}
                  <div className="mt-8 grid gap-5 md:mt-0 md:grid-cols-3 lg:gap-6">
>>>>>>> 7e7fd09 (Improve Joint Venture and Outright Purchase UI in PartnershipPage)
                    {model.stages.map((stage, sIdx) => {
                      const StageIcon = ui.stageIcons[sIdx] || MapPin;

                      return (
<<<<<<< HEAD
                        <React.Fragment key={stage.label}>
                          <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: isJointVenture ? 0.52 : 0.5,
                              delay: shouldReduceMotion
                                ? 0
                                : isJointVenture
                                  ? 0.14 + sIdx * 0.12
                                  : sIdx * 0.08,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className={`group relative z-10 flex flex-col justify-between border ${
                              isJointVenture
                                ? 'rounded-[18px] p-7 transition-[border-color,box-shadow] duration-300 ease-out sm:p-8'
                                : 'rounded-2xl p-6 transition-all duration-300 sm:p-7'
                            } ${ui.cardSurfaces[sIdx]}`}
                          >
                            <div>
                              <div
                                className={`flex items-center justify-between gap-3 ${
                                  isJointVenture ? 'mb-8' : 'mb-6'
                                }`}
                              >
                                <span
                                  className={`grid h-11 w-11 place-items-center rounded-xl border transition-colors duration-300 ${ui.iconBoxes[sIdx]}`}
                                >
                                  <StageIcon
                                    size={20}
                                    strokeWidth={isJointVenture ? 1.45 : 1.6}
                                  />
                                </span>

                                {isJointVenture ? (
                                  <span
                                    className={`inline-flex items-center gap-2 font-display text-[15px] font-medium tracking-[0.16em] tabular-nums transition-colors duration-300 ${ui.stepTones[sIdx]}`}
                                  >
                                    <span className="h-px w-4 bg-current opacity-35" />
                                    <span>{STEP_NUMBERS[sIdx]}</span>
                                  </span>
                                ) : (
                                  <span
                                    className={`text-[11px] font-semibold tracking-[0.22em] md:hidden ${ui.mobileStepTones[sIdx]}`}
                                  >
                                    {STEP_NUMBERS[sIdx]}
                                  </span>
                                )}
                              </div>

                              <p
                                className={`font-semibold uppercase ${
                                  isJointVenture
                                    ? 'text-[10.5px] tracking-[0.24em]'
                                    : 'text-[11px] tracking-[0.22em]'
                                } ${ui.labelTones[sIdx]}`}
                              >
                                {stage.label}
                              </p>

                              <h3
                                className={`font-display tracking-[-0.02em] ${
                                  isJointVenture
                                    ? 'mt-2.5 text-[1.6rem] font-normal leading-tight sm:text-[1.7rem]'
                                    : 'mt-2 text-2xl font-medium'
                                }`}
                              >
                                {stage.title}
                              </h3>

                              <p
                                className={`${
                                  isJointVenture
                                    ? 'mt-3 text-[14px] leading-[1.65]'
                                    : 'mt-2.5 text-sm leading-6'
                                } ${ui.detailTones[sIdx]}`}
                              >
                                {stage.detail}
                              </p>
                            </div>
                          </motion.div>

                          {isJointVenture && sIdx < model.stages.length - 1 && (
                            <div
                              aria-hidden="true"
                              className="mx-auto h-4 w-px bg-[#1F5B3B]/25 md:hidden"
                            />
                          )}
                        </React.Fragment>
=======
                        <motion.div
                          key={stage.label}
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.5,
                            delay: sIdx * 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 sm:p-7 ${ui.cardSurfaces[sIdx]}`}
                        >
                          <div>
                            <div className="mb-6 flex items-center justify-between gap-3">
                              <span
                                className={`grid h-11 w-11 place-items-center rounded-xl border transition-colors duration-300 ${ui.iconBoxes[sIdx]}`}
                              >
                                <StageIcon size={20} strokeWidth={1.6} />
                              </span>

                              <span
                                className={`text-[11px] font-semibold tracking-[0.22em] md:hidden ${ui.mobileStepTones[sIdx]}`}
                              >
                                {STEP_NUMBERS[sIdx]}
                              </span>
                            </div>

                            <p
                              className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${ui.labelTones[sIdx]}`}
                            >
                              {stage.label}
                            </p>

                            <h3 className="font-display mt-2 text-2xl font-medium tracking-[-0.02em]">
                              {stage.title}
                            </h3>

                            <p className={`mt-2.5 text-sm leading-6 ${ui.detailTones[sIdx]}`}>
                              {stage.detail}
                            </p>
                          </div>
                        </motion.div>
>>>>>>> 7e7fd09 (Improve Joint Venture and Outright Purchase UI in PartnershipPage)
                      );
                    })}
                  </div>

                  {/* Two Bottom Information Panels */}
<<<<<<< HEAD
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {bottomPanels.map(({ key, label, text, PanelIcon }, pIdx) => (
                      <motion.div
                        key={key}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: isJointVenture ? 0.5 : 0.55,
                          delay: shouldReduceMotion
                            ? 0
                            : isJointVenture
                              ? 0.54 + pIdx * 0.1
                              : 0.12,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`flex h-full items-start gap-4 border text-sm text-[#2f4236] ${
                          isJointVenture
                            ? 'group rounded-[18px] border-[#1F5B3B]/14 bg-[#EEF3EC] px-5 py-4 leading-[1.65] transition-[border-color,background-color,box-shadow] duration-300 ease-out hover:border-[#1F5B3B]/40 hover:bg-[#E7EFE3] hover:shadow-[0_10px_26px_rgba(16,41,29,0.06)] sm:px-6 sm:py-5'
                            : 'rounded-2xl border-[#1d6b3e]/12 bg-[#EFF5EC] p-5 leading-6'
                        }`}
                      >
                        <span
                          className={`mt-0.5 grid flex-shrink-0 place-items-center rounded-xl border bg-white text-[#1F5B3B] ${
                            isJointVenture
                              ? 'h-9 w-9 border-[#1F5B3B]/15 transition-colors duration-300 group-hover:border-[#1F5B3B] group-hover:bg-[#1F5B3B] group-hover:text-white'
                              : 'h-8 w-8 border-[#1d6b3e]/15 text-[#1d6b3e]'
                          }`}
                        >
                          <PanelIcon
                            size={16}
                            strokeWidth={isJointVenture ? 1.55 : 1.75}
                          />
                        </span>
                        <span className="pt-0.5">
                          <strong className="font-semibold text-[#10291D]">{label}</strong>{' '}
                          {text}
                        </span>
                      </motion.div>
                    ))}
                  </div>
=======
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 grid gap-4 md:grid-cols-2"
                  >
                    <div className="flex h-full items-start gap-3.5 rounded-2xl border border-[#1d6b3e]/12 bg-[#EFF5EC] p-5 text-sm leading-6 text-[#2f4236]">
                      <span className="mt-0.5 grid h-8 w-8 flex-shrink-0 place-items-center rounded-xl border border-[#1d6b3e]/15 bg-white text-[#1d6b3e]">
                        <CheckCircle2 size={16} strokeWidth={1.75} />
                      </span>
                      <span className="pt-0.5">
                        <strong className="font-semibold text-[#10291D]">Best for:</strong>{' '}
                        {model.bestFor}
                      </span>
                    </div>

                    <div className="flex h-full items-start gap-3.5 rounded-2xl border border-[#1d6b3e]/12 bg-[#EFF5EC] p-5 text-sm leading-6 text-[#2f4236]">
                      <span className="mt-0.5 grid h-8 w-8 flex-shrink-0 place-items-center rounded-xl border border-[#1d6b3e]/15 bg-white text-[#1d6b3e]">
                        <ShieldCheck size={16} strokeWidth={1.75} />
                      </span>
                      <span className="pt-0.5">
                        <strong className="font-semibold text-[#10291D]">Benefit:</strong>{' '}
                        {model.benefit}
                      </span>
                    </div>
                  </motion.div>
>>>>>>> 7e7fd09 (Improve Joint Venture and Outright Purchase UI in PartnershipPage)
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 3. COMPARISON */}
        <PartnershipComparison onSelectModel={setSelectedModel} />

        {/* 4. WHY PARTNER WITH TULASI */}
        <section className="bg-[#10291D] px-6 py-20 text-white md:px-10 md:py-24 lg:px-14">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-12 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D6B563]">
                WHY PARTNER WITH US
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[0.98] tracking-[-0.04em]">
                Four reasons landowners choose Tulasi Foundation.
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whyPartnerReasons.map((reason, idx) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl border border-white/15 bg-white/[0.04] p-6"
                >
                  <div className="font-display text-3xl font-medium text-[#D6B563]">
                    {reason.title}
                  </div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#a9d4b5]">
                    {reason.subtitle}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-white/75">{reason.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PARTNERSHIP JOURNEY */}
        <PartnershipJourney />

        {/* 6. LANDOWNER ENQUIRY FORM */}
        <LandownerEnquiryForm preselectedModel={selectedModel} />
      </main>

      <Footer />
    </div>
  );
};

export default PartnershipPage;
