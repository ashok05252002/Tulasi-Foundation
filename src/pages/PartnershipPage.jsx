import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CheckCircle2, Handshake, KeyRound, ShieldCheck } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PartnershipComparison from '../components/PartnershipComparison';
import PartnershipJourney from '../components/PartnershipJourney';
import LandownerEnquiryForm from '../components/LandownerEnquiryForm';
import { partnershipModels, whyPartnerReasons } from '../data/partnershipData';

const PartnershipPage = () => {
  const [selectedModel, setSelectedModel] = useState('');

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
            {partnershipModels.map((model, idx) => {
              const Icon = idx === 0 ? Handshake : KeyRound;
              return (
                <motion.div
                  key={model.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="rounded-[28px] border border-[#10291D]/10 bg-white p-7 sm:p-10 lg:p-12 shadow-[0_10px_35px_rgba(16,41,29,0.04)]"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#10291D]/10 pb-6 md:flex-row md:items-end">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#257318]">
                        {model.badge}
                      </span>
                      <h2 className="font-display mt-2 flex items-center gap-3 text-3xl font-light text-[#10291D] sm:text-4xl">
                        <Icon size={28} className="text-[#257318]" />
                        <span>{model.title}</span>
                      </h2>
                    </div>
                    <p className="max-w-md text-sm text-[#5c6860] md:text-base">{model.summary}</p>
                  </div>

                  {/* Three Stages */}
                  <div className="mt-8 grid gap-5 md:grid-cols-3">
                    {model.stages.map((stage, sIdx) => {
                      const isMiddle = sIdx === 1;
                      const isFinal = sIdx === 2;
                      return (
                        <div
                          key={stage.label}
                          className={`rounded-2xl p-6 ${
                            isMiddle
                              ? 'bg-[#10291D] text-white'
                              : isFinal
                              ? 'bg-[#257318] text-white'
                              : 'border border-[#10291D]/10 bg-[#F7F4ED] text-[#10291D]'
                          }`}
                        >
                          <p
                            className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                              isMiddle
                                ? 'text-[#D6B563]'
                                : isFinal
                                ? 'text-[#E2EDDB]'
                                : 'text-[#257318]'
                            }`}
                          >
                            {stage.label}
                          </p>
                          <h3 className="font-display mt-2 text-2xl font-medium">
                            {stage.title}
                          </h3>
                          <p
                            className={`mt-2 text-sm leading-6 ${
                              isMiddle || isFinal ? 'text-white/85' : 'text-[#5c6860]'
                            }`}
                          >
                            {stage.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Best For & Benefit */}
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="flex items-start gap-2.5 rounded-xl bg-[#E2EDDB]/60 p-4 text-sm text-[#10291D]">
                      <CheckCircle2 size={17} className="mt-0.5 flex-shrink-0 text-[#257318]" />
                      <span>
                        <strong className="font-semibold">Best for:</strong> {model.bestFor}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 rounded-xl bg-[#E2EDDB]/60 p-4 text-sm text-[#10291D]">
                      <ShieldCheck size={17} className="mt-0.5 flex-shrink-0 text-[#257318]" />
                      <span>
                        <strong className="font-semibold">Benefit:</strong> {model.benefit}
                      </span>
                    </div>
                  </div>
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
