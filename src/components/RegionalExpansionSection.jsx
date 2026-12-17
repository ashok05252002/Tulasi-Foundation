import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { companyData } from '../data/companyData';

const HIGHLIGHTS = ['Approvals first', 'Quality construction', 'Transparent dealing'];

const RegionalExpansionSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="expansion"
      className="relative scroll-mt-28 md:scroll-mt-32 bg-[#10291D] px-6 py-20 text-white md:px-10 md:py-28 lg:px-14 overflow-hidden"
    >
      {/* Smooth Cream-to-Forest Smudge Transitions */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#F7F4ED] via-[#10291D]/35 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#F7F4ED] via-[#10291D]/35 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D6B563]">
            OUR NEXT STEP
          </p>
          <h2 className="font-display text-[clamp(2.5rem,5.2vw,4.8rem)] font-light leading-[0.95] tracking-[-0.045em]">
            From Kanyakumari
            <span className="block text-[#D6B563]">to Chennai.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/80 md:text-lg">
            After successful delivery in Kanyakumari, Tulasi Foundation brings the same approach to Chennai — combining statutory discipline with end-to-end execution.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {HIGHLIGHTS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white"
              >
                <CheckCircle2 size={14} className="text-[#D6B563]" />
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#a9d4b5]">
                <MapPin size={14} />
                Established Base
              </div>
              <p className="font-display mt-2 text-2xl font-light text-white">Kanyakumari</p>
              <p className="mt-1 text-xs leading-5 text-white/70">
                {companyData.completedAjraDisplay} completed AJRA Garden projects · {companyData.villasBuiltDisplay} villas built
              </p>
            </div>

            <div className="rounded-2xl border border-[#D6B563]/40 bg-[#D6B563]/10 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B563]">
                <Sparkles size={14} />
                Now Expanding
              </div>
              <p className="font-display mt-2 text-2xl font-light text-white">Chennai</p>
              <p className="mt-1 text-xs leading-5 text-white/75">
                Open for residential development and landowner partnerships.
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Tamil Nadu SVG Map with Kanyakumari & Chennai Markers */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-[460px] rounded-[28px] border border-white/10 bg-[#143525]/70 p-6 sm:p-8">
            <svg
              viewBox="0 0 360 440"
              className="w-full h-auto"
              role="img"
              aria-label="Map of Tamil Nadu showing Tulasi Foundation expansion from Kanyakumari to Chennai"
            >
              {/* Stylized accurate Tamil Nadu outline */}
              <path
                d="M278 44 L296 50 L292 78 L280 105 L268 134 L256 168 L260 202 L248 232 L228 258 L202 276 L210 296 L186 322 L162 348 L142 376 L118 408 L98 416 L90 398 L100 374 L92 346 L84 316 L96 286 L72 262 L52 246 L48 220 L74 202 L86 178 L112 166 L136 144 L152 118 L184 102 L208 82 L238 66 L262 52 Z"
                fill="#1d4d35"
                stroke="#D6B563"
                strokeOpacity="0.55"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Subtle State Label */}
              <text
                x="182"
                y="214"
                textAnchor="middle"
                fill="#F7F4ED"
                fillOpacity="0.4"
                fontSize="12"
                fontWeight="600"
                letterSpacing="4"
              >
                TAMIL NADU
              </text>

              {/* Connecting Corridor Line: Kanyakumari (106, 404) -> Chennai (286, 56) */}
              <motion.path
                d="M 106 404 Q 190 230 286 56"
                fill="none"
                stroke="#D6B563"
                strokeWidth="3"
                strokeDasharray="8 7"
                strokeLinecap="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Kanyakumari Marker */}
              <g transform="translate(106, 404)">
                <circle r="14" fill="#F7F4ED" fillOpacity="0.18" />
                <circle r="7" fill="#F7F4ED" stroke="#257318" strokeWidth="2.5" />
                <text
                  x="16"
                  y="3"
                  fill="#FFFFFF"
                  fontSize="13"
                  fontWeight="600"
                >
                  Kanyakumari
                </text>
                <text
                  x="16"
                  y="18"
                  fill="#a9d4b5"
                  fontSize="10"
                >
                  5 projects · 50+ villas
                </text>
              </g>

              {/* Chennai Marker */}
              <g transform="translate(286, 56)">
                {!shouldReduceMotion && (
                  <motion.circle
                    r="16"
                    fill="#D6B563"
                    initial={{ scale: 0.8, opacity: 0.45 }}
                    animate={{ scale: [0.85, 1.45, 0.85], opacity: [0.45, 0.1, 0.45] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
                <circle r="8" fill="#D6B563" stroke="#10291D" strokeWidth="2.5" />
                <text
                  x="-16"
                  y="-6"
                  textAnchor="end"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="600"
                >
                  Chennai
                </text>
                <text
                  x="-16"
                  y="10"
                  textAnchor="end"
                  fill="#D6B563"
                  fontSize="10"
                  fontWeight="600"
                >
                  Now entering
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegionalExpansionSection;
