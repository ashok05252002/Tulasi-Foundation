import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, User } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CompanyTimeline from '../components/CompanyTimeline';
import TrackRecordSection from '../components/TrackRecordSection';
import InHouseCapabilitiesSection from '../components/InHouseCapabilitiesSection';
import { companyData } from '../data/companyData';

const CORE_PILLARS = [
  {
    title: 'Rooted in Kanyakumari, led by experience.',
    body: (
      <>
        Led by Managing Director{' '}
        <strong className="font-semibold text-[#102c1c]">
          {companyData.leadership.managingDirector.name}
        </strong>
        , Tulasi Foundation brings{' '}
        <strong className="font-semibold text-[#102c1c]">
          {companyData.experienceYears} years of real estate experience
        </strong>{' '}
        across land, layouts, and homes in southern Tamil Nadu.
      </>
    ),
  },
  {
    title: 'DTCP approvals first, quality construction next.',
    body: (
      <>
        We develop{' '}
        <strong className="font-semibold text-[#102c1c]">
          DTCP-approved plots, villas, and apartments
        </strong>
        , handling statutory planning and layout approvals before construction begins.
      </>
    ),
  },
  {
    title: 'Design to delivery, under one roof.',
    body: (
      <>
        With our own experienced architecture team, construction execution, interiors, CCTV security, and home theatre solutions, every stage is handled by our own people — from design to handover.
      </>
    ),
  },
  {
    title: 'Known for honest dealing and keeping our word.',
    body: (
      <>
        Having delivered{' '}
        <strong className="font-semibold text-[#102c1c]">
          {companyData.completedAjraDisplay} completed AJRA Garden projects
        </strong>
        ,{' '}
        <strong className="font-semibold text-[#102c1c]">
          {companyData.villasBuiltDisplay} villas
        </strong>
        , and{' '}
        <strong className="font-semibold text-[#102c1c]">
          {companyData.sqFtSoldFormatted} sq. ft. sold
        </strong>
        , we bring the same transparent approach to Chennai.
      </>
    ),
  },
];

const DEVELOP_CATEGORIES = [
  {
    number: '01',
    title: 'Plots',
    tagline: 'DTCP-Approved Layouts',
    description:
      'DTCP-approved residential layouts with clear planning, giving buyers and landowners statutory clarity from day one.',
    link: '/projects',
  },
  {
    number: '02',
    title: 'Villas',
    tagline: '50+ Villas Built',
    description:
      'Homes built on approved land, supported by our in-house architecture, construction, interiors, and handover teams.',
    link: '/projects',
  },
  {
    number: '03',
    title: 'Apartments',
    tagline: 'One Trusted Developer',
    description:
      'Quality construction from one trusted developer, with end-to-end accountability from planning to delivery.',
    link: '/projects',
  },
];

const AboutPage = () => {
  useEffect(() => {
    document.title = 'About Us | Tulasi Foundation';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#102c1c] selection:bg-[#1d6b3e] selection:text-white">
      <Header />

      <main className="overflow-hidden">
        {/* TOP BRAND BANNER */}
        <section className="pt-24 pb-4 sm:pt-28 md:pt-36 md:pb-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex flex-col items-center"
          >
            <span className="font-display text-lg sm:text-xl font-bold tracking-[0.3em] text-[#102c1c]">
              {companyData.name.toUpperCase()}
            </span>
            <span className="mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.34em] text-[#1d6b3e]">
              {companyData.tagline.toUpperCase()}
            </span>
          </motion.div>
        </section>

        {/* SECTION 1: HERO BANNER */}
        <section className="relative px-3 sm:px-6 md:px-10 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto overflow-hidden rounded-tl-[100px] sm:rounded-tl-[180px] md:rounded-tl-[280px] lg:rounded-tl-[340px] rounded-tr-[30px] sm:rounded-tr-[54px] md:rounded-tr-[80px] rounded-b-[28px] sm:rounded-b-[44px] bg-[#f8f6f0] shadow-[0_24px_70px_rgba(16,44,28,0.09)]"
            >
              <img
                src="/photos/tulasi-plant-sand.jpg"
                alt="Tulasi Plant Sprouting from Sand"
                className="h-[460px] sm:h-[560px] md:h-[660px] lg:h-[720px] w-full object-cover object-[75%_center] sm:object-right md:object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#edd9ba]/90 via-[#edd9ba]/45 to-transparent sm:w-3/5 pointer-events-none" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-white/70 via-white/20 to-transparent" />

              <div className="absolute inset-y-0 left-0 z-10 flex flex-col justify-center px-5 py-8 sm:px-12 sm:py-0 md:px-16 lg:px-20 max-w-md sm:max-w-xl md:max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#102c1c]/10 border border-[#102c1c]/15 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#102c1c] mb-4 sm:mb-5">
                    <span className="h-2 w-2 rounded-full bg-[#1d6b3e]" />
                    Rooted In Kanyakumari
                  </span>

                  <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-light leading-[0.93] tracking-[0.03em] text-[#102c1c]">
                    OUR <span className="font-bold text-[#1d6b3e]">STORY</span>
                  </h1>

                  <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-[#203126] font-medium max-w-md sm:max-w-lg">
                    31 years of real estate experience across land, DTCP-approved layouts, and finished homes — built on honest dealing and promises delivered.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: WHO WE ARE & LEADERSHIP */}
        <section className="pt-12 sm:pt-16 md:pt-20 pb-16 md:pb-24 px-4 sm:px-6 md:px-10 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-[clamp(2.8rem,7vw,5.4rem)] font-light tracking-tight text-[#102c1c] leading-[1.05]"
            >
              Who <span className="font-bold text-[#102c1c]">we</span> are
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-6 sm:mt-8 text-base sm:text-lg leading-relaxed text-[#4a554f]"
            >
              <p>
                <strong className="font-bold text-[#102c1c]">
                  Rooted in Kanyakumari, expanding to Chennai.
                </strong>{' '}
                Tulasi Foundation brings {companyData.experienceYears} years of real estate experience to every project. From DTCP-approved plots to finished villas, our own teams handle every stage.
              </p>
            </motion.div>

            {/* Core Pillars */}
            <div className="mt-10 sm:mt-12 space-y-7 sm:space-y-8">
              {CORE_PILLARS.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start gap-3.5 sm:gap-4.5"
                >
                  <span className="mt-1.5 flex h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0 items-center justify-center text-[#1d6b3e]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
                      <polygon points="12 2 22 12 12 22 2 12" />
                    </svg>
                  </span>

                  <div className="text-sm sm:text-base leading-relaxed text-[#4a554f]">
                    <p>
                      <strong className="font-bold text-[#102c1c]">{pillar.title}</strong>{' '}
                      {pillar.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Leadership Cards */}
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#102c1c]/10 bg-[#F7F4ED] p-6 sm:p-8">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#257318]">
                  <User size={15} />
                  Leadership · Nagercoil
                </div>
                <h3 className="font-display mt-3 text-2xl font-medium text-[#102c1c]">
                  {companyData.leadership.managingDirector.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#5c6860]">
                  {companyData.leadership.managingDirector.designation}
                </p>
                <p className="mt-3 flex items-center gap-2 text-xs text-[#5c6860]">
                  <MapPin size={14} className="text-[#257318]" />
                  <span>Kanyakumari District, Southern Tamil Nadu</span>
                </p>
              </div>

              <div className="rounded-2xl border border-[#102c1c]/10 bg-[#F7F4ED] p-6 sm:p-8">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#257318]">
                  <User size={15} />
                  Leadership · Chennai
                </div>
                <h3 className="font-display mt-3 text-2xl font-medium text-[#102c1c]">
                  {companyData.leadership.projectDirector.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#5c6860]">
                  {companyData.leadership.projectDirector.designation}
                </p>
                <p className="mt-3 flex items-center gap-2 text-xs text-[#5c6860]">
                  <MapPin size={14} className="text-[#257318]" />
                  <span>Anna Nagar East, Chennai</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: TRACK RECORD */}
        <section className="border-y border-black/10 bg-[#faf8f4] py-14 sm:py-16 px-4 sm:px-6 md:px-10 lg:px-14">
          <div className="mx-auto max-w-[1400px]">
            <TrackRecordSection />
          </div>
        </section>

        {/* SECTION 4: INTERACTIVE MILESTONE TIMELINE */}
        <CompanyTimeline />

        {/* SECTION 5: IN-HOUSE CAPABILITIES */}
        <InHouseCapabilitiesSection />

        {/* SECTION 6: WHAT WE BUILD */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-14 bg-white">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-14 max-w-2xl"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1d6b3e]">
                WHAT WE BUILD
              </p>
              <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#102c1c]">
                From approved land to a finished home.
              </h2>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:gap-8">
              {DEVELOP_CATEGORIES.map((cat, idx) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className="flex flex-col justify-between rounded-[24px] border border-black/8 bg-[#faf8f4] p-6 transition-all duration-300 hover:border-[#1d6b3e]/40 hover:shadow-xl hover:-translate-y-1 sm:p-7 lg:p-8"
                >
                  <div>
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#1d6b3e]">
                      {cat.number}
                    </span>
                    <h3 className="font-display mt-6 text-2xl sm:text-3xl font-light text-[#102c1c]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#1d6b3e]">
                      {cat.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#5c6860]">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-black/8">
                    <Link
                      to={cat.link}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#102c1c] hover:text-[#1d6b3e] transition-colors"
                    >
                      Explore Developments <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: CALL TO ACTION */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-14 bg-[#faf8f4]">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-[24px] sm:rounded-[32px] bg-[#102c1c] px-5 py-10 text-center text-white sm:px-14 sm:py-16 shadow-[0_24px_70px_rgba(16,44,28,0.2)]"
            >
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D6B563]">
                NEXT STEPS
              </span>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl md:text-5xl font-light leading-tight">
                Looking to buy a property or partner on your land?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/80">
                Explore our AJRA Garden projects in Kanyakumari or speak with us about Joint Venture and Outright Purchase opportunities.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="/projects"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#102c1c] transition-all hover:bg-[#86efac] sm:w-auto"
                >
                  Explore Projects <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/partnership"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D6B563]/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B563] transition-all hover:bg-[#D6B563] hover:text-[#102c1c] sm:w-auto"
                >
                  Partner With Us
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
