import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { companyData } from '../data/companyData';

const HEADING_WORDS = ['A', 'Landmark', 'of'];

const HERO_STATS = [
  {
    numeric: 31,
    unit: 'yrs',
    spacedUnit: true,
    label: 'in real estate',
  },
  {
    numeric: 50,
    unit: '+',
    spacedUnit: false,
    label: 'villas built',
  },
  {
    numeric: 10,
    unit: 'L+',
    spacedUnit: false,
    label: 'sq. ft. sold',
  },
];

const HeroStatValue = ({ stat, start }) => {
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(shouldReduceMotion ? stat.numeric : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(stat.numeric);
      return undefined;
    }
    if (!start) {
      setCount(0);
      return undefined;
    }

    let frameId;
    const duration = 1350;
    const delayMs = 700;
    let startTime = null;

    const timeoutId = setTimeout(() => {
      const tick = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * stat.numeric));
        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          setCount(stat.numeric);
        }
      };
      frameId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [start, stat.numeric, shouldReduceMotion]);

  return (
    <span className="inline-flex items-baseline tabular-nums">
      <span>{count}</span>
      <span
        className={`font-normal text-[#D6B563] text-[0.62em] tracking-normal ${
          stat.spacedUnit ? 'ml-1.5' : 'ml-0.5'
        }`}
      >
        {stat.unit}
      </span>
    </span>
  );
};

const Hero = ({ playVideo = true }) => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const scrollProgressScaleX = useTransform(scrollYProgress, [0, 0.85], [0.16, 1]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    video.defaultMuted = true;

    const startPlayback = () => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise?.catch) {
        playPromise.catch(() => {});
      }
    };

    if (playVideo) {
      if (video.readyState >= 2) {
        startPlayback();
      } else {
        video.addEventListener('loadeddata', startPlayback, { once: true });
        video.addEventListener('canplay', startPlayback, { once: true });
      }
      startPlayback();
    } else {
      video.pause();
    }

    const handleFocus = () => {
      if (playVideo && video.paused) {
        startPlayback();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleFocus);
    };
  }, [playVideo]);

  const handleSmoothJump = (e, targetId) => {
    const el = document.querySelector(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
      window.history.pushState(null, '', targetId);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] lg:h-[100svh] lg:min-h-[760px] flex-col overflow-hidden bg-[#0a1c12] text-[#F7F4ED]"
    >
      {/* Background Video with subtle cinematic ambient zoom + scroll parallax */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        initial={shouldReduceMotion ? false : { scale: 1 }}
        animate={
          shouldReduceMotion || !playVideo
            ? { scale: 1 }
            : { scale: [1, 1.05, 1] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 24, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <motion.video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={(e) => {
            e.currentTarget.muted = true;
            if (playVideo) e.currentTarget.play().catch(() => {});
          }}
          className="h-full w-full object-cover"
          style={shouldReduceMotion ? undefined : { y: videoY, scale: videoScale }}
        >
          <source src="/videos/hero/tulasi-hero.mp4" type="video/mp4" />
        </motion.video>
      </motion.div>

      {/* Layered forest-green atmospheric gradients preserving open sky clarity */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,rgba(6,24,14,0.88)_0%,rgba(6,24,14,0.62)_38%,rgba(8,28,17,0.28)_68%,rgba(8,28,17,0.14)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(6,22,13,0.92)_0%,rgba(6,22,13,0.52)_38%,rgba(6,22,13,0.1)_68%,rgba(6,22,13,0.44)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#06180e]/60 to-transparent" />
      {/* Soft seamless transition edge into the warm cream #f7f4ed About section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-14 bg-gradient-to-b from-transparent via-[#f7f4ed]/35 to-[#f7f4ed]" />

      {/* Main Content Container */}
      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-between px-6 pb-16 pt-28 sm:px-8 sm:pb-16 sm:pt-32 md:px-10 md:pb-20 md:pt-36 lg:px-14"
        style={shouldReduceMotion ? undefined : { y: textY, opacity: textOpacity }}
      >
        {/* Top Architectural Metadata Row */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: playVideo ? 1 : 0, y: playVideo ? 0 : 12 }}
          transition={{ duration: 0.75, delay: playVideo ? 0.16 : 0, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-2"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#F7F4ED]/90 sm:text-xs">
            {companyData.hero.eyebrow}
          </span>

          <div className="hidden items-center gap-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#CBD4CE]/80 sm:flex sm:text-[11px]">
            <span>{companyData.establishedRegion}</span>
            <span className="h-1 w-1 rounded-full bg-[#D6B563]" />
            <span>{companyData.expansionRegion}</span>
            <span className="text-white/30">·</span>
            <span className="text-[#D6B563]/90">{companyData.offerings.join(' · ')}</span>
          </div>
        </motion.div>

        {/* Primary Asymmetric Composition */}
        <div className="my-auto grid items-end gap-10 py-8 sm:py-10 lg:grid-cols-[1.26fr_420px] lg:gap-14 xl:grid-cols-[1.3fr_440px]">
          {/* Left Column: Monumental Display Typography + Editorial Statistics */}
          <div>
            <h1 className="max-w-5xl">
              <span
                className="font-display block font-light leading-[0.98] tracking-[-0.04em] text-[#F7F4ED]/95"
                style={{ fontSize: 'clamp(2.7rem, 5.8vw, 6.4rem)' }}
              >
                {HEADING_WORDS.map((word, index) => (
                  <span
                    key={word}
                    className="inline-block overflow-hidden pb-1 align-bottom"
                    style={{ marginRight: '0.26em' }}
                  >
                    <motion.span
                      className="inline-block"
                      initial={shouldReduceMotion ? false : { y: '108%', opacity: 0 }}
                      animate={
                        playVideo
                          ? { y: '0%', opacity: 1 }
                          : { y: '108%', opacity: 0 }
                      }
                      transition={{
                        duration: 0.85,
                        delay: playVideo ? 0.25 + index * 0.085 : 0,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>

              <span className="-ml-1 mt-1 block overflow-hidden px-1 pb-3 pr-4">
                <motion.span
                  className="font-editorial inline-block bg-gradient-to-r from-[#F3DF9E] via-[#D8B663] to-[#B78F3E] bg-clip-text pl-1 pr-3 italic font-normal leading-[0.93] tracking-[-0.02em] text-transparent"
                  style={{
                    fontSize: 'clamp(3.4rem, 7.9vw, 8.35rem)',
                  }}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { y: '88%', opacity: 0, filter: 'blur(6px)' }
                  }
                  animate={
                    playVideo
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '88%', opacity: 0, filter: 'blur(6px)' }
                  }
                  transition={{
                    duration: 0.95,
                    delay: playVideo ? 0.52 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {companyData.hero.headingHighlight}
                </motion.span>
              </span>
            </h1>

            {/* Clean Editorial Statistics */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: playVideo ? 1 : 0, y: playVideo ? 0 : 18 }}
              transition={{ duration: 0.8, delay: playVideo ? 0.78 : 0, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-2xl border-t border-white/15 pt-5 sm:mt-10 sm:pt-6"
            >
              <div className="grid grid-cols-3 gap-5 sm:gap-10">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="group py-1 transition-colors duration-300"
                  >
                    <p className="font-display text-2xl font-light tracking-[-0.03em] text-[#F7F4ED] transition-colors duration-300 group-hover:text-white sm:text-4xl md:text-[2.75rem] md:leading-none">
                      <HeroStatValue stat={stat} start={playVideo} />
                    </p>

                    <p className="mt-2 text-[9.5px] font-medium uppercase tracking-[0.15em] text-[#CBD4CE]/85 transition-colors duration-300 group-hover:text-[#F7F4ED] sm:text-[11px] sm:tracking-[0.18em]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Narrative + Bespoke CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: playVideo ? 1 : 0, y: playVideo ? 0 : 24 }}
            transition={{ duration: 0.85, delay: playVideo ? 0.68 : 0, ease: [0.16, 1, 0.3, 1] }}
            className="lg:pb-1"
          >
            <p className="max-w-md text-sm leading-[1.75] text-[#CBD4CE] sm:text-base md:text-[1.075rem] md:leading-[1.8]">
              <span className="font-medium text-[#E8CE82]">DTCP-approved</span> layouts and{' '}
              <span className="text-[#F7F4ED]">quality construction</span>, from the team behind{' '}
              <span className="font-medium text-[#E8CE82]">AJRA Garden</span> projects in Kanyakumari.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
              <a
                href="#projects"
                onClick={(e) => handleSmoothJump(e, '#projects')}
                className="group inline-flex items-center gap-3 rounded-full bg-[#F7F4ED] py-2.5 pl-6 pr-2.5 text-sm font-semibold tracking-wide text-[#10291D] transition-colors duration-300 hover:bg-[#D6B563] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B563] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1c12]"
              >
                <span>Explore Projects</span>
                <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-[#10291D] text-[#F7F4ED] transition-colors duration-300">
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 ease-out group-hover:-translate-y-6 group-hover:translate-x-6"
                  />
                  <ArrowUpRight
                    size={15}
                    className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
                  />
                </span>
              </a>

              <a
                href="#contact"
                onClick={(e) => handleSmoothJump(e, '#contact')}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-[#0a1e13]/65 px-6 py-3.5 text-sm font-semibold tracking-wide text-[#F7F4ED] transition-all duration-300 hover:border-[#D6B563]/80 hover:bg-[#10291D] hover:text-[#F3DF9E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B563] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1c12]"
              >
                <span>Book Site Visit</span>
                <ArrowUpRight
                  size={15}
                  className="text-[#D6B563] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Footer & Animated Scroll Progress */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: playVideo ? 1 : 0 }}
          transition={{ duration: 0.8, delay: playVideo ? 0.92 : 0 }}
          className="relative flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-4 text-[10.5px] uppercase tracking-[0.22em] text-[#CBD4CE]/80 sm:flex-row sm:items-center sm:pt-5 sm:text-xs"
        >
          <motion.span
            className="pointer-events-none absolute left-0 top-0 h-px w-full origin-left bg-gradient-to-r from-[#D6B563]/85 via-[#D6B563]/40 to-transparent"
            style={shouldReduceMotion ? { scaleX: 0.16 } : { scaleX: scrollProgressScaleX }}
          />

          <span>Tulasi Foundation · Featured development</span>

          <a
            href="#about"
            onClick={(e) => handleSmoothJump(e, '#about')}
            className="group flex items-center gap-3 text-[#CBD4CE]/90 transition-colors duration-300 hover:text-[#F3DF9E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B563] rounded-full"
          >
            <span>Scroll to discover</span>
            <span className="relative h-px w-10 overflow-hidden bg-white/20">
              {!shouldReduceMotion ? (
                <motion.span
                  className="absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-transparent via-[#D6B563] to-transparent"
                  animate={{ x: ['-100%', '220%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              ) : (
                <span className="absolute inset-y-0 left-0 w-full bg-[#D6B563]/75" />
              )}
            </span>
            <span className="grid h-7 w-7 place-items-center rounded-full border border-white/20 transition-colors duration-300 group-hover:border-[#D6B563]">
              <motion.span
                className="inline-flex text-[#D6B563]"
                animate={shouldReduceMotion ? undefined : { y: [-1.5, 2, -1.5] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <ArrowDown size={13} />
              </motion.span>
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
