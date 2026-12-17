import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Handshake } from 'lucide-react';
import { motion } from 'framer-motion';

const PartnershipTeaser = () => {
  return (
    <section className="bg-[#F7F4ED] px-6 py-16 md:px-10 md:py-20 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[30px] border border-[#10291D]/12 bg-[#E2EDDB]/70 p-8 sm:p-12 lg:p-14"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#10291D] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6B563]">
                <Handshake size={13} />
                For Landowners
              </div>
              <h2 className="font-display mt-4 text-[clamp(2rem,4.2vw,3.8rem)] font-light leading-[0.98] tracking-[-0.04em] text-[#10291D]">
                Your Land. Our Expertise.
                <span className="block text-[#257318]">Shared Possibilities.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#3d5345] md:text-base">
                Looking to develop or sell your land in Kanyakumari or Chennai? Explore our Joint Venture and Outright Purchase partnership models, backed by 31 years of real estate and DTCP approval experience.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:justify-end">
              <Link
                to="/partnership"
                className="group inline-flex items-center gap-3 rounded-full bg-[#10291D] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#257318]"
              >
                <span>Explore Land Partnerships</span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#10291D]">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnershipTeaser;

