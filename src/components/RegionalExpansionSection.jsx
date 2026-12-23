import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { companyData } from '../data/companyData';

const HIGHLIGHTS = ['Approvals first', 'Quality construction', 'Transparent dealing'];

// High-fidelity Tamil Nadu geographical boundary from DataMeet GeoJSON (projected to 360x440)
const TAMIL_NADU_PATH =
  'M 271.6 146.6 L 272.7 146.4 L 273.2 148.8 L 275.5 149 L 276.2 147.3 L 276.4 149.7 L 277.4 148.6 L 279.1 149.3 L 276.8 150.8 L 274.5 149.4 L 272.8 153 L 278.2 153.3 L 277.6 156.4 L 276.4 156 L 277.6 157.2 L 275.8 168.1 L 280.2 181.5 L 278.4 181.2 L 279.3 182.9 L 281.2 182.3 L 282.3 205.1 L 282 206.8 L 281.3 205.8 L 278.6 207.1 L 275 205.9 L 276.1 208.7 L 273.3 208.2 L 274.5 209.3 L 273.3 210.4 L 275.8 212.8 L 277.9 212.3 L 277.5 213.5 L 280.3 213.8 L 279.1 214 L 280.2 214.8 L 279.2 215.7 L 281.8 217.6 L 280.9 218.7 L 283.7 253.9 L 278 254.8 L 273.8 250.9 L 272.2 251 L 272.9 252.2 L 267.8 250.4 L 266.1 251.6 L 273.7 253.7 L 275.1 252.9 L 277 254.6 L 261.9 252.5 L 262.5 250.9 L 266.2 250.2 L 260.5 249.2 L 261.3 251.1 L 260.1 252.1 L 251.9 251.3 L 245.5 255.3 L 240.9 263.3 L 240.8 266.9 L 243.2 270.6 L 236.5 277.2 L 233.6 283.2 L 224.9 292.8 L 218.9 308 L 221 312 L 229.2 320 L 238.2 321.3 L 216.4 323.2 L 207.7 326.1 L 207.4 327.6 L 204.3 327.1 L 202.4 328.5 L 202.8 329.7 L 197.8 331.5 L 187.7 332.5 L 178 339.4 L 174 336.9 L 177.6 340.1 L 173.9 342.7 L 171.3 348.2 L 170.8 356.3 L 173 355.9 L 173 354.4 L 173.5 355.8 L 169.2 360.7 L 168.7 374.2 L 164.3 379.3 L 164.3 382.3 L 147.7 390.7 L 142.4 396 L 132.8 397.7 L 130.4 402 L 114.9 399.1 L 100.6 387.7 L 103.3 385 L 105.8 385.7 L 104.2 381.3 L 109.1 377.3 L 107.5 373.6 L 110.3 373.8 L 112.7 370.6 L 105.4 357.2 L 106.8 357.4 L 109.3 354.6 L 111.5 350.8 L 111.1 348.6 L 108.7 345.1 L 107.3 345.6 L 103.8 338.8 L 107.1 337.1 L 108 333.6 L 111.7 329.9 L 110.7 327.5 L 112.7 325.5 L 112.7 320 L 113.8 317.6 L 115.6 317.5 L 117.1 310.6 L 120 309.3 L 121.2 306.2 L 117.3 302.6 L 117.5 299.6 L 116.5 301.7 L 115.1 299.7 L 111.6 301.6 L 107.9 299 L 105 298.9 L 107.5 291.5 L 108.7 291.1 L 108.8 287.2 L 110.4 286.6 L 108.8 284.9 L 109.7 282.6 L 108.1 281.4 L 108.5 279.5 L 112.2 274.9 L 111.2 270.9 L 107.3 266 L 112.1 264.4 L 113.4 258.5 L 111.2 257.6 L 109 249.5 L 105.6 249.2 L 98.3 253.3 L 97.4 255.8 L 93 258.5 L 88.6 257.4 L 85.8 254.6 L 85.9 253 L 84.2 253.9 L 82.9 252.7 L 84.2 248.4 L 82.1 244.7 L 83.6 233.3 L 81.9 230.5 L 86.4 230.3 L 85.2 227.4 L 88 220.8 L 87.4 218.8 L 84.2 218.3 L 82.7 214.7 L 71.6 210.5 L 75.3 203.3 L 78.7 203.8 L 81.1 202.3 L 79.4 203.3 L 77.6 202.4 L 77.5 197.3 L 74.3 195.7 L 76.6 191.4 L 74.7 189.9 L 69.8 193 L 60.8 191.9 L 58.5 193.4 L 58.1 190 L 64.3 185.9 L 64.2 181.9 L 58.2 179.9 L 55.7 176.4 L 50.6 174.7 L 49.8 175.7 L 46.9 173.7 L 44.4 174.7 L 43.5 167.6 L 46.5 165.7 L 48 167.6 L 51.7 166.4 L 53.7 163.7 L 57.3 163 L 56.5 161.3 L 58.4 161.5 L 61.9 158.6 L 64.3 160.5 L 65.6 164.5 L 77.9 164.5 L 83.9 166.9 L 84.8 165.1 L 83.3 162.2 L 88 152.9 L 92 154.1 L 92.8 151.7 L 94.9 151.5 L 96.7 152.8 L 96.1 154.1 L 98.1 153.1 L 99.4 156.8 L 101.9 157.6 L 101.4 154.2 L 109.7 152.8 L 110.6 151.5 L 113.5 151.8 L 116.2 154.4 L 118.4 153.1 L 122.4 155 L 124.8 149.1 L 124.6 145.6 L 126.2 146.6 L 126.6 142.8 L 138.6 142.3 L 140.2 137.6 L 145.3 130.9 L 142.1 126.7 L 125.6 125.1 L 125.2 121.9 L 126.2 120.2 L 130.4 119.2 L 134.9 113.2 L 135.9 106.2 L 132.6 106.8 L 134.6 104.7 L 132.8 104.3 L 132.2 100.8 L 134 96.6 L 133.5 94.2 L 137.8 93 L 139.4 94.7 L 141 93.1 L 142.9 93.7 L 147.4 85.5 L 146.4 82.3 L 149.1 80.6 L 155.6 79.4 L 156.3 80.8 L 154.7 83.3 L 156.2 83.7 L 157.2 81.3 L 159.4 84.9 L 160.7 84.9 L 161.6 81.5 L 163.7 81.7 L 168.6 86.6 L 175.2 87.7 L 175.7 89.9 L 173.5 91.6 L 173.8 92.9 L 178.1 91.8 L 179.8 94.4 L 184.4 96.9 L 190.7 97.1 L 190.8 93.7 L 192.9 93.6 L 192.7 91.8 L 194.3 91.3 L 192.6 88.9 L 195.4 91.1 L 195.2 92.5 L 197.1 91.6 L 196.6 88.2 L 198.9 86.7 L 201 78.5 L 201.9 76.5 L 203.3 76.5 L 201.1 72.5 L 203.6 69.9 L 206.4 70.8 L 207 67.3 L 210.4 67.9 L 218 65.2 L 218.8 69.7 L 221.6 69.8 L 219.6 68.7 L 220.9 66.5 L 225.4 65.9 L 231.2 70.1 L 236.7 70.5 L 241 64 L 241 61.9 L 244.2 61.5 L 246.9 64.5 L 250 62.3 L 249.5 60 L 254.3 58.6 L 256 56.4 L 255.4 55.5 L 253.7 56.7 L 254.6 52.1 L 251.3 50.7 L 254.9 49.3 L 261.1 49.8 L 264.9 54.5 L 270.7 52 L 271 55.5 L 272.5 55.2 L 272 57 L 274.3 56 L 275.7 57.8 L 278.4 55.9 L 274.2 52.7 L 276.3 50.6 L 278 52 L 279.4 50.5 L 282.7 50.6 L 287.6 48.4 L 289.5 45.8 L 288.1 43.8 L 290.1 42.9 L 290.8 39.5 L 294.9 38.4 L 291.8 35.6 L 297.1 34.8 L 297 38.8 L 300 37.7 L 307.6 40.4 L 309.5 34 L 312.7 41 L 312.2 42.8 L 310.2 43.1 L 313.1 46.1 L 313.4 42.4 L 314.5 52.1 L 308.9 76 L 308.4 87.6 L 302.4 107.3 L 292.7 120.3 L 283.5 136 L 281.8 135.5 L 281.2 141.9 L 279.4 140.3 L 275.4 144.1 L 274 140.1 L 276.2 138.8 L 273.3 139.4 L 271.5 136.6 L 269.4 138.1 L 269.2 139.7 L 272.9 139.8 L 271.5 142.2 L 274.6 145.2 L 272.4 146.1 L 273.1 144.4 L 271.8 144.3 L 270.2 146.9 L 271.6 146.6 Z';

const KANYAKUMARI_POS = { x: 129.5, y: 401.3 };
const CHENNAI_POS = { x: 309.5, y: 66.2 };
const ROUTE_LINE = `M ${KANYAKUMARI_POS.x} ${KANYAKUMARI_POS.y} Q 204 226 ${CHENNAI_POS.x} ${CHENNAI_POS.y}`;

const RegionalExpansionSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const mapRef = useRef(null);
  const outlineRef = useRef(null);
  const interactionTimerRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [outlineLength, setOutlineLength] = useState(1500);
  const [pulseCount, setPulseCount] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (outlineRef.current) {
      const len = outlineRef.current.getTotalLength();
      if (len > 0) setOutlineLength(len);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (interactionTimerRef.current) {
        clearTimeout(interactionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      setHasEntered(true);
      return undefined;
    }

    const node = mapRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const isVisible = shouldReduceMotion || hasEntered;

  const handleChennaiTrigger = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (isInteracting) return;

    setIsInteracting(true);
    setPulseCount((prev) => prev + 1);

    interactionTimerRef.current = setTimeout(
      () => {
        setIsInteracting(false);
      },
      shouldReduceMotion ? 450 : 1350
    );
  };

  const handleChennaiKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleChennaiTrigger(e);
    }
  };

  return (
    <section
      id="expansion"
      className="relative scroll-mt-28 md:scroll-mt-32 bg-[#10291D] px-5 py-16 text-white sm:px-6 sm:py-20 md:px-10 md:py-28 lg:px-14 overflow-hidden"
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

        {/* Tamil Nadu SVG Map matching reference composition */}
        <div ref={mapRef} className="relative flex items-center justify-center">
          <div className="relative w-full max-w-[460px] rounded-[28px] border border-white/10 bg-[#143525]/65 p-4 sm:p-8">
            <svg
              viewBox="0 0 360 440"
              className="h-auto w-full"
              role="img"
              aria-label="Map of Tamil Nadu showing Tulasi Foundation expansion from Kanyakumari to Chennai"
            >
              <defs>
                {/* Mask draws progressively from Kanyakumari to Chennai so dashes stay crisp */}
                <mask id="expansion-route-mask">
                  <motion.path
                    d={ROUTE_LINE}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="8"
                    strokeLinecap="round"
                    initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: isVisible ? 1 : 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 2.0, delay: 2.05, ease: [0.42, 0, 0.58, 1] }
                    }
                  />
                </mask>

                {/* Click-triggered mask progressively illuminates dashed route on Chennai tap */}
                {pulseCount > 0 && !shouldReduceMotion && (
                  <mask id={`expansion-route-click-mask-${pulseCount}`}>
                    <motion.path
                      key={`click-mask-path-${pulseCount}`}
                      d={ROUTE_LINE}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="10"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.05, ease: [0.42, 0, 0.58, 1] }}
                    />
                  </mask>
                )}
              </defs>

              {/* Step 1a: Subtle land fill fade-in */}
              <motion.path
                d={TAMIL_NADU_PATH}
                fill="#1B4731"
                stroke="none"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: isVisible ? 1 : 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.9, delay: 0.9, ease: 'easeInOut' }
                }
              />

              {/* Step 1b: Tamil Nadu boundary reveal via stroke-dasharray & stroke-dashoffset (~1.8s) */}
              <motion.path
                ref={outlineRef}
                d={TAMIL_NADU_PATH}
                fill="none"
                stroke="#C9AD60"
                strokeOpacity="0.65"
                strokeWidth="1.4"
                strokeLinejoin="round"
                strokeDasharray={outlineLength}
                initial={
                  shouldReduceMotion
                    ? { strokeDashoffset: 0 }
                    : { strokeDashoffset: outlineLength }
                }
                animate={{
                  strokeDashoffset: isVisible ? 0 : outlineLength,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 1.8, ease: [0.42, 0, 0.58, 1] }
                }
              />

              {/* Subtle state name */}
              <motion.text
                x="156"
                y="206"
                textAnchor="middle"
                fill="#F7F4ED"
                fontSize="11"
                fontWeight="600"
                letterSpacing="4.5"
                initial={shouldReduceMotion ? { opacity: 0.38 } : { opacity: 0 }}
                animate={{ opacity: isVisible ? 0.38 : 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.7, delay: 1.25, ease: 'easeOut' }
                }
              >
                TAMIL NADU
              </motion.text>

              {/* Step 3: Dashed champagne-gold connecting route (Kanyakumari -> Chennai, ~2.0s) */}
              <path
                d={ROUTE_LINE}
                fill="none"
                stroke="#C9AD60"
                strokeOpacity="0.85"
                strokeWidth="1.8"
                strokeDasharray="6 5"
                strokeLinecap="round"
                mask="url(#expansion-route-mask)"
              />

              {/* Click-triggered route highlight along exact existing dashed path */}
              {pulseCount > 0 && (
                <motion.path
                  key={`click-route-glow-${pulseCount}`}
                  d={ROUTE_LINE}
                  fill="none"
                  stroke="#F4DF9E"
                  strokeWidth="2.1"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                  mask={
                    shouldReduceMotion
                      ? undefined
                      : `url(#expansion-route-click-mask-${pulseCount})`
                  }
                  initial={{ strokeOpacity: 0 }}
                  animate={{ strokeOpacity: [0, 0.95, 0] }}
                  transition={{
                    duration: shouldReduceMotion ? 0.45 : 1.3,
                    ease: 'easeInOut',
                  }}
                />
              )}

              {/* Step 2: Kanyakumari indicator (Southern tip) */}
              <g transform={`translate(${KANYAKUMARI_POS.x}, ${KANYAKUMARI_POS.y})`}>
                <motion.g
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.65 }
                  }
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    scale: isVisible ? 1 : 0.65,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.45, delay: 1.65, ease: [0.16, 1, 0.3, 1] }
                  }
                >
                  <circle
                    r="14.5"
                    fill="#A8BEA5"
                    fillOpacity="0.12"
                  />
                  <circle r="10.5" fill="#143525" />
                  <circle
                    r="10.5"
                    fill="#2B593F"
                    fillOpacity="0.78"
                    stroke="#A8BEA5"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M -5 -0.4 L 0 -4.8 L 5 -0.4 M -3.6 -1.5 L -3.6 4.4 L 3.6 4.4 L 3.6 -1.5 M -1.1 4.4 L -1.1 1.6 L 1.1 1.6 L 1.1 4.4"
                    fill="none"
                    stroke="#F7F4ED"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.g>

                <motion.g
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -4 }}
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    x: isVisible ? 0 : -4,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.45, delay: 1.8, ease: 'easeOut' }
                  }
                >
                  <text
                    x="19"
                    y="-2"
                    fill="#FFFFFF"
                    fontSize="13"
                    fontWeight="600"
                  >
                    Kanyakumari
                  </text>
                  <text
                    x="19"
                    y="13"
                    fill="#A8BEA5"
                    fontSize="10"
                    fontWeight="500"
                  >
                    5 projects · 50+ villas
                  </text>
                </motion.g>
              </g>

              {/* Step 4: Chennai indicator (Northern coast, reveals after route finishes) */}
              <g transform={`translate(${CHENNAI_POS.x}, ${CHENNAI_POS.y})`}>
                {/* Click ripple effect originating from Chennai marker */}
                {pulseCount > 0 && !shouldReduceMotion && (
                  <motion.circle
                    key={`chennai-ripple-${pulseCount}`}
                    cx="0"
                    cy="0"
                    fill="none"
                    stroke="#C9AD60"
                    strokeWidth="1"
                    initial={{ r: 10.5, strokeOpacity: 0.7 }}
                    animate={{ r: 27, strokeOpacity: 0 }}
                    transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}

                <motion.g
                  role="button"
                  tabIndex={0}
                  aria-label="Highlight Chennai expansion destination and corridor"
                  onClick={handleChennaiTrigger}
                  onKeyDown={handleChennaiKeyDown}
                  className="group cursor-pointer touch-manipulation focus:outline-none [&:focus-visible_.chennai-focus-ring]:opacity-100"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.7 }
                  }
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    scale: isVisible ? 1 : 0.7,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.45, delay: 3.95, ease: [0.16, 1, 0.3, 1] }
                  }
                >
                  {/* Accessible touch hit area */}
                  <circle r="18" fill="transparent" />

                  {/* Keyboard focus ring */}
                  <circle
                    r="16.5"
                    fill="none"
                    stroke="#F4DF9E"
                    strokeWidth="1.25"
                    className="chennai-focus-ring opacity-0 transition-opacity duration-200"
                  />

                  <circle
                    r="15"
                    fill="#C9AD60"
                    fillOpacity={isInteracting ? 0.24 : 0.12}
                    className="transition-all duration-300 group-hover:fill-opacity-20"
                  />
                  <circle r="10.5" fill="#143525" />
                  <circle
                    r="10.5"
                    fill="#C9AD60"
                    fillOpacity={isInteracting ? 0.28 : 0.18}
                    stroke="#C9AD60"
                    strokeOpacity={isInteracting ? 0.9 : 0.55}
                    strokeWidth="0.95"
                    className="transition-all duration-300 group-hover:stroke-opacity-90"
                  />

                  <motion.g
                    style={{
                      transformOrigin: 'center',
                      transformBox: 'fill-box',
                      filter: isInteracting
                        ? 'drop-shadow(0 0 6px rgba(201, 173, 96, 0.65))'
                        : 'drop-shadow(0 0 0px rgba(201, 173, 96, 0))',
                    }}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : {
                            rotate: pulseCount * 360,
                            scale: isInteracting ? [1, 1.18, 1] : 1,
                          }
                    }
                    transition={{
                      rotate: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                    }}
                  >
                    <path
                      d="M 0 -5 L 1.32 -1.62 L 4.95 -1.41 L 2.14 0.9 L 3.06 4.41 L 0 2.45 L -3.06 4.41 L -2.14 0.9 L -4.95 -1.41 L -1.32 -1.62 Z"
                      fill="none"
                      stroke={isInteracting ? '#F4DF9E' : '#C9AD60'}
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                      className="transition-colors duration-300 group-hover:stroke-[#F4DF9E]"
                    />
                  </motion.g>
                </motion.g>

                <motion.g
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 4 }}
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    x: isVisible ? 0 : 4,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.45, delay: 4.1, ease: 'easeOut' }
                  }
                >
                  <text
                    x="-19"
                    y="-4"
                    textAnchor="end"
                    fill={isInteracting ? '#F4DF9E' : '#FFFFFF'}
                    fontSize="14"
                    fontWeight="600"
                    className="transition-all duration-300"
                    style={{ opacity: isInteracting ? 1 : 0.96 }}
                  >
                    Chennai
                  </text>
                  <text
                    x="-19"
                    y="11"
                    textAnchor="end"
                    fill="#C9AD60"
                    fontSize="10"
                    fontWeight="500"
                    className="transition-opacity duration-300"
                    style={{ opacity: isInteracting ? 1 : 0.9 }}
                  >
                    Now entering
                  </text>
                </motion.g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegionalExpansionSection;
