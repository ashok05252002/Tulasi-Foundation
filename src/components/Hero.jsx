import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const HEADING_WORDS = ['A', 'Landmark', 'of'];

const HERO_STATS = [
  { value: '31 yrs', label: 'in real estate' },
  { value: '50+', label: 'villas built' },
  { value: '10L+', label: 'sq. ft. sold' },
];

const Hero = ({ playVideo = true }) => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.13]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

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

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-[100svh] min-h-[720px] overflow-hidden bg-[#0d2116] text-white"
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
        className="absolute inset-0 h-full w-full object-cover"
        style={shouldReduceMotion ? undefined : { y: videoY, scale: videoScale }}
      >
        <source src="/videos/hero/tulasi-hero.mp4" type="video/mp4" />
      </motion.video>

      {/* Subtle directional scrims keeping drone footage clear and readable */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(5,24,14,0.74)_0%,rgba(5,24,14,0.42)_38%,rgba(5,24,14,0.14)_68%,rgba(5,24,14,0.04)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(4,20,12,0.76)_0%,rgba(4,20,12,0.28)_34%,transparent_60%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-14 bg-gradient-to-b from-transparent via-[#f7f4ed]/40 to-[#f7f4ed]" />

      <motion.div
        className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-20 lg:px-14"
        style={shouldReduceMotion ? undefined : { y: textY, opacity: textOpacity }}
      >
        <div className="mb-auto pt-36 md:pt-44">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: playVideo ? 1 : 0, y: playVideo ? 0 : 16 }}
            transition={{ duration: 0.75, delay: playVideo ? 0.18 : 0 }}
            className="flex items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-white/90"
          >
            <span className="h-px w-12 bg-[#E5C675]" />
            <span>TULASI FOUNDATION</span>
          </motion.div>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_410px]">
          <div>
            <h1 className="max-w-5xl">
              <span
                className="font-display block font-light leading-[0.94] tracking-[-0.035em] text-white text-5xl sm:text-7xl md:text-8xl"
                style={{ fontSize: 'clamp(3.6rem, 7.2vw, 7.4rem)' }}
              >
                {HEADING_WORDS.map((word, index) => (
                  <span
                    key={word}
                    className="inline-block overflow-hidden align-bottom pb-1"
                    style={{ marginRight: '0.28em' }}
                  >
                    <motion.span
                      className="inline-block"
                      initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                      animate={
                        playVideo
                          ? { y: '0%', opacity: 1 }
                          : { y: '105%', opacity: 0 }
                      }
                      transition={{
                        duration: 0.85,
                        delay: playVideo ? 0.28 + index * 0.09 : 0,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>

              <span className="mt-1 block overflow-hidden pb-2">
                <motion.span
                  className="font-editorial inline-block italic font-medium leading-[0.92] tracking-[-0.02em] text-[#E5C675] text-6xl sm:text-7xl md:text-8xl"
                  style={{
                    fontSize: 'clamp(4.2rem, 8.6vw, 8.8rem)',
                    textShadow: '0 4px 20px rgba(0,0,0,0.35)',
                  }}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { y: '85%', opacity: 0, filter: 'blur(6px)' }
                  }
                  animate={
                    playVideo
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '85%', opacity: 0, filter: 'blur(6px)' }
                  }
                  transition={{
                    duration: 0.95,
                    delay: playVideo ? 0.56 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  Developments
                </motion.span>
              </span>
            </h1>

            {/* Compact Hero Statistics */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: playVideo ? 1 : 0, y: playVideo ? 0 : 16 }}
              transition={{ duration: 0.8, delay: playVideo ? 0.85 : 0 }}
              className="mt-8 grid max-w-xl grid-cols-3 gap-6 border-t border-white/20 pt-6 sm:gap-10"
            >
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#d8f1dc]/90 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: playVideo ? 1 : 0, y: playVideo ? 0 : 24 }}
            transition={{ duration: 0.85, delay: playVideo ? 0.72 : 0, ease: [0.16, 1, 0.3, 1] }}
            className="pb-2 lg:pb-4"
          >
            <p className="max-w-md text-base leading-7 text-white/90 sm:text-lg md:text-xl md:leading-8">
              DTCP-approved layouts and quality construction, from the team behind AJRA Garden projects in Kanyakumari.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#102c1c] transition-all hover:bg-[#d8f1dc] hover:scale-[1.02]"
              >
                Explore Projects
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/20 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/15"
              >
                Book Site Visit
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: playVideo ? 1 : 0 }}
          transition={{ duration: 0.8, delay: playVideo ? 0.95 : 0 }}
          className="mt-8 flex items-center justify-between border-t border-white/25 pt-5 text-xs sm:text-sm uppercase tracking-[0.18em] text-white/75"
        >
          <span>Tulasi Foundation · Featured development</span>
          <a href="#about" className="flex items-center gap-2 transition-colors hover:text-white">
            Scroll to discover <ArrowDown size={14} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
