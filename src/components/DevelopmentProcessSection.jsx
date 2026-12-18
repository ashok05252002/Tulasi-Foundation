import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { companyData } from '../data/companyData';

const STAGE_HIGHLIGHTS = [
  [
    'Careful site selection with clear access and neighbourhood potential.',
    'Boundary survey and physical verification before planning begins.',
  ],
  [
    'Buyers: clear planning, documented compliance, and easier bank financing.',
    'Landowners: statutory DTCP approvals handled properly from day one.',
  ],
  [
    'Quality building and layout execution led by our own experienced teams.',
    'Structured supervision across foundation, masonry, and finishing.',
  ],
  [
    'A legally sound plot or finished home, built on approved land.',
    'Delivered by one trusted developer from start to final handover.',
  ],
];

const StageIllustration = ({ stageIndex, reduceMotion }) => {
  const draw = (delay = 0, duration = 0.8) =>
    reduceMotion
      ? { initial: false, animate: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <svg
      viewBox="0 0 560 340"
      className="h-full w-full max-h-[340px]"
      fill="none"
      role="img"
      aria-label={`Architectural illustration for stage ${stageIndex + 1}: ${
        companyData.developmentProcess[stageIndex]?.title || ''
      }`}
    >
      {/* Subtle Architectural Ground Horizon */}
      <line
        x1="40"
        y1="278"
        x2="520"
        y2="278"
        stroke="#E2EDDB"
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />

      {stageIndex === 0 && (
        <g>
          {/* Distant Hills Silhouette */}
          <motion.path
            d="M 40 246 Q 130 182 225 224 Q 315 170 420 218 Q 475 196 520 226 L 520 278 L 40 278 Z"
            fill="#163A25"
            stroke="#a9d4b5"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            {...draw(0.05, 0.8)}
          />

          {/* Ground / Earth Plot Terrace */}
          <motion.path
            d="M 88 278 L 138 228 L 422 228 L 472 278 Z"
            fill="#257318"
            fillOpacity="0.28"
            stroke="#D6B563"
            strokeWidth="2"
            strokeLinejoin="round"
            {...draw(0.12, 0.75)}
          />

          {/* Front Access Road */}
          <motion.path
            d="M 232 278 L 248 252 L 312 252 L 328 278"
            fill="#163A25"
            stroke="#E2EDDB"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            {...draw(0.22, 0.55)}
          />

          {/* Boundary Pillars & Clean Fencing Line */}
          <motion.path
            d="M 138 228 L 138 206 M 280 228 L 280 206 M 422 228 L 422 206 M 138 214 L 422 214"
            stroke="#F7F4ED"
            strokeOpacity="0.75"
            strokeWidth="1.6"
            strokeLinecap="round"
            {...draw(0.28, 0.65)}
          />

          {/* Palm / Tree Silhouettes Framing the Land */}
          <g>
            <line x1="108" y1="264" x2="108" y2="200" stroke="#D6B563" strokeWidth="2" />
            <circle cx="108" cy="186" r="20" fill="#257318" stroke="#a9d4b5" strokeWidth="1.4" />
            <line x1="452" y1="264" x2="452" y2="208" stroke="#D6B563" strokeWidth="2" />
            <circle cx="452" cy="194" r="18" fill="#257318" stroke="#a9d4b5" strokeWidth="1.4" />
          </g>

          {/* Site Location Pin */}
          <motion.g
            initial={reduceMotion ? false : { y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <path
              d="M 280 112 C 262 112 248 126 248 144 C 248 168 280 198 280 198 C 280 198 312 168 312 144 C 312 126 298 112 280 112 Z"
              fill="#D6B563"
              stroke="#F7F4ED"
              strokeWidth="2"
            />
            <circle cx="280" cy="144" r="10" fill="#10291D" />
          </motion.g>
        </g>
      )}

      {stageIndex === 1 && (
        <g>
          {/* Official DTCP Approval Document Sheet */}
          <motion.g
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <path
              d="M 136 46 L 380 46 L 416 82 L 416 286 L 136 286 Z"
              fill="#F7F4ED"
              stroke="#D6B563"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Folded Corner */}
            <path
              d="M 380 46 L 380 82 L 416 82"
              fill="#E2EDDB"
              stroke="#D6B563"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Document Header */}
          <text
            x="164"
            y="84"
            fill="#10291D"
            fontSize="12"
            fontWeight="700"
            letterSpacing="2"
          >
            DTCP LAYOUT APPROVAL
          </text>
          <line
            x1="164"
            y1="96"
            x2="360"
            y2="96"
            stroke="#10291D"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />

          {/* Mini Site Plan Box Inside Document */}
          <rect
            x="164"
            y="112"
            width="104"
            height="68"
            rx="6"
            fill="#E2EDDB"
            stroke="#257318"
            strokeWidth="1.5"
          />
          <motion.path
            d="M 164 146 L 268 146 M 216 112 L 216 180"
            stroke="#257318"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            strokeDasharray="3 3"
            {...draw(0.18, 0.55)}
          />

          {/* Document Specification Lines */}
          <motion.path
            d="M 286 122 L 386 122 M 286 140 L 372 140 M 286 158 L 382 158 M 286 176 L 352 176"
            stroke="#10291D"
            strokeOpacity="0.35"
            strokeWidth="2.4"
            strokeLinecap="round"
            {...draw(0.15, 0.6)}
          />

          {/* Animated Signature Being Signed */}
          <g>
            <line
              x1="164"
              y1="252"
              x2="268"
              y2="252"
              stroke="#10291D"
              strokeOpacity="0.3"
              strokeWidth="1.4"
            />
            <motion.path
              d="M 172 242 C 180 222, 190 248, 200 232 C 208 220, 214 246, 224 234 C 232 226, 240 244, 258 236"
              stroke="#10291D"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              {...draw(0.32, 0.75)}
            />
            <text
              x="164"
              y="268"
              fill="#5c6860"
              fontSize="9"
              fontWeight="600"
              letterSpacing="1.4"
            >
              AUTHORIZED SIGNATORY
            </text>
          </g>

          {/* Animated Official Stamp */}
          <g transform="translate(348, 234)">
            <motion.g
              initial={reduceMotion ? false : { scale: 1.3, opacity: 0, rotate: -14 }}
              animate={{ scale: 1, opacity: 1, rotate: -8 }}
              transition={{ duration: 0.45, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            >
              <circle
                r="34"
                fill="#257318"
                fillOpacity="0.14"
                stroke="#257318"
                strokeWidth="2.5"
              />
              <circle
                r="27"
                stroke="#257318"
                strokeOpacity="0.7"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
              <motion.path
                d="M -10 -2 L -3 5 L 11 -9"
                stroke="#257318"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                {...draw(0.82, 0.35)}
              />
              <text
                x="0"
                y="18"
                textAnchor="middle"
                fill="#257318"
                fontSize="8.5"
                fontWeight="800"
                letterSpacing="1.3"
              >
                APPROVED
              </text>
            </motion.g>
          </g>
        </g>
      )}

      {stageIndex === 2 && (
        <g>
          {/* Concrete Foundation Plinth */}
          <motion.path
            d="M 120 278 L 120 258 L 430 258 L 430 278"
            fill="#257318"
            fillOpacity="0.22"
            stroke="#E2EDDB"
            strokeWidth="1.8"
            {...draw(0.05, 0.6)}
          />

          {/* Structural Columns & Masonry Walls */}
          <motion.path
            d="M 142 258 L 142 146 L 290 146 L 290 258 M 290 176 L 408 176 L 408 258"
            stroke="#F7F4ED"
            strokeWidth="2.2"
            strokeLinejoin="round"
            {...draw(0.15, 0.8)}
          />

          {/* Internal Pillars & Lintel Beams */}
          <motion.path
            d="M 206 258 L 206 146 M 348 258 L 348 176 M 142 198 L 290 198"
            stroke="#a9d4b5"
            strokeOpacity="0.75"
            strokeWidth="1.6"
            {...draw(0.28, 0.7)}
          />

          {/* Roof Truss / Framing Under Construction */}
          <motion.path
            d="M 132 146 L 216 94 L 300 146 M 216 94 L 216 146 M 174 120 L 258 120"
            stroke="#D6B563"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...draw(0.38, 0.75)}
          />

          {/* Scaffolding / Elevation Guide Lines */}
          <motion.path
            d="M 436 258 L 436 106 L 390 106 M 436 106 L 456 106 M 404 106 L 404 134"
            stroke="#D6B563"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            {...draw(0.45, 0.6)}
          />
        </g>
      )}

      {stageIndex === 3 && (
        <g>
          {/* Landscaped Ground & Entry Pathway */}
          <motion.path
            d="M 76 278 L 484 278"
            stroke="#a9d4b5"
            strokeWidth="2"
            {...draw(0.05, 0.5)}
          />
          <motion.path
            d="M 224 278 L 240 250 L 274 250 L 290 278"
            fill="#D6B563"
            fillOpacity="0.25"
            stroke="#D6B563"
            strokeWidth="1.4"
            {...draw(0.2, 0.5)}
          />

          {/* Finished Villa Body */}
          <motion.path
            d="M 142 278 L 142 152 L 222 100 L 302 152 L 302 278 Z"
            fill="#163A25"
            stroke="#F7F4ED"
            strokeWidth="2.2"
            strokeLinejoin="round"
            {...draw(0.1, 0.7)}
          />

          {/* Contemporary Side Wing */}
          <motion.path
            d="M 302 174 L 414 174 L 414 278 L 302 278"
            fill="#257318"
            fillOpacity="0.35"
            stroke="#F7F4ED"
            strokeWidth="2"
            strokeLinejoin="round"
            {...draw(0.2, 0.65)}
          />

          {/* Architectural Pitched Roof Overhang */}
          <motion.path
            d="M 126 160 L 222 92 L 316 160"
            stroke="#D6B563"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...draw(0.3, 0.6)}
          />

          {/* Warm Lit Windows & Entrance Door */}
          <rect
            x="240"
            y="206"
            width="34"
            height="72"
            rx="3"
            fill="#D6B563"
            fillOpacity="0.88"
          />
          <rect
            x="166"
            y="182"
            width="44"
            height="34"
            rx="3"
            fill="#D6B563"
            fillOpacity="0.45"
            stroke="#F7F4ED"
            strokeWidth="1.4"
          />
          <rect
            x="332"
            y="198"
            width="54"
            height="38"
            rx="3"
            fill="#D6B563"
            fillOpacity="0.45"
            stroke="#F7F4ED"
            strokeWidth="1.4"
          />

          {/* Landscaping Trees */}
          <g>
            <line x1="102" y1="278" x2="102" y2="232" stroke="#D6B563" strokeWidth="2" />
            <circle cx="102" cy="214" r="24" fill="#257318" stroke="#a9d4b5" strokeWidth="1.5" />
            <line x1="448" y1="278" x2="448" y2="242" stroke="#D6B563" strokeWidth="2" />
            <circle cx="448" cy="226" r="19" fill="#257318" stroke="#a9d4b5" strokeWidth="1.5" />
          </g>
        </g>
      )}
    </svg>
  );
};

const DevelopmentProcessSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  const stages = companyData.developmentProcess;
  const currentStage = stages[activeStage] || stages[0];
  const currentHighlights = STAGE_HIGHLIGHTS[activeStage] || [];
  const isFirst = activeStage === 0;
  const isLast = activeStage === stages.length - 1;

  const handlePrev = () => {
    if (!isFirst) setActiveStage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (!isLast) setActiveStage((prev) => prev + 1);
  };

  return (
    <section
      id="process"
      className="scroll-mt-28 md:scroll-mt-32 border-y border-[#10291D]/10 bg-[#F7F4ED] px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#10291D]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#257318]">
              DEVELOPMENT JOURNEY
            </p>
            <h2 className="font-display max-w-3xl text-[clamp(2.2rem,4.6vw,4.3rem)] font-light leading-[0.98] tracking-[-0.04em] text-[#10291D]">
              From a piece of land to a{' '}
              <span className="text-[#257318]">place called home.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="max-w-sm text-sm leading-6 text-[#5c6860]">
              Step through our four-stage development sequence — approvals first, quality construction next.
            </p>
            <span className="hidden rounded-full border border-[#10291D]/15 bg-white px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#10291D] sm:inline-block">
              {currentStage.step} / 0{stages.length}
            </span>
          </div>
        </div>

        {/* Interactive Architectural Stage Showcase */}
        <div className="overflow-hidden rounded-[28px] border border-[#10291D]/12 bg-white shadow-[0_14px_45px_rgba(16,41,29,0.06)]">
          <div className="grid lg:grid-cols-[1.18fr_0.82fr]">
            {/* Left Illustration Canvas */}
            <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#10291D] p-6 sm:min-h-[380px] sm:p-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(37,115,24,0.28),transparent_60%)]" />

              <div className="relative z-10 w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.step}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 10, scale: 0.985 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, y: -8, scale: 0.985 }
                    }
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center justify-center"
                  >
                    <StageIllustration
                      stageIndex={activeStage}
                      reduceMotion={shouldReduceMotion}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <span className="absolute left-6 top-6 rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6B563] backdrop-blur-sm">
                Stage {currentStage.step}
              </span>
            </div>

            {/* Right Active Stage Content & Manual Controls */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.step}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#257318]">
                    Step {currentStage.step} of 0{stages.length}
                  </p>
                  <h3 className="font-display mt-3 text-3xl font-light tracking-[-0.03em] text-[#10291D] sm:text-4xl">
                    {currentStage.step} · {currentStage.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#5c6860]">
                    {currentStage.description}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-[#10291D]/10 pt-6 text-sm text-[#3d5345]">
                    {currentHighlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 flex-shrink-0 text-[#257318]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* Previous & Next Arrow Controls */}
              <div className="mt-10 flex items-center justify-between border-t border-[#10291D]/10 pt-6">
                <span className="text-xs font-medium text-[#5c6860]">
                  Navigate stages
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={isFirst}
                    aria-label="Previous development stage"
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#257318] ${
                      isFirst
                        ? 'cursor-not-allowed border-[#10291D]/10 bg-[#F7F4ED] text-[#10291D]/25'
                        : 'border-[#10291D]/20 bg-white text-[#10291D] hover:border-[#257318] hover:bg-[#257318] hover:text-white'
                    }`}
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={isLast}
                    aria-label="Next development stage"
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#257318] ${
                      isLast
                        ? 'cursor-not-allowed border-[#10291D]/10 bg-[#F7F4ED] text-[#10291D]/25'
                        : 'border-[#10291D] bg-[#10291D] text-white hover:border-[#257318] hover:bg-[#257318]'
                    }`}
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Clickable Stage Labels Bar */}
          <div className="grid grid-cols-2 border-t border-[#10291D]/10 bg-[#FAF8F4] sm:grid-cols-4">
            {stages.map((stage, index) => {
              const isActive = index === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(index)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative flex flex-col items-start border-b border-r border-[#10291D]/10 p-4 text-left transition-colors last:border-r-0 sm:border-b-0 sm:p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#257318] ${
                    isActive
                      ? 'bg-[#E2EDDB]/70 text-[#10291D]'
                      : 'text-[#5c6860] hover:bg-white hover:text-[#10291D]'
                  }`}
                >
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                      isActive ? 'text-[#257318]' : 'text-[#7a857e]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="mt-1 text-xs font-semibold sm:text-sm">
                    {stage.title}
                  </span>
                  {isActive && (
                    <span className="absolute inset-x-0 top-0 h-[3px] bg-[#257318]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentProcessSection;
