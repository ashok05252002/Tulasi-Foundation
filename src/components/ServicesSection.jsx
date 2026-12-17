import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const items = [
  {
    no: '01',
    title: 'Plots',
    category: 'DTCP-APPROVED LAYOUTS',
    image: '/photos/offering-plots.jpg',
    tagline: 'DTCP-Approved Layouts with Clear Planning',
    copy: 'Carefully planned residential plots on DTCP-approved land, giving buyers clear planning and landowners a reliable development approach.',
    tags: ['DTCP-Approved Layouts', 'Clear Planning', 'Transparent Dealing'],
    linkText: 'Explore Plots',
  },
  {
    no: '02',
    title: 'Villas',
    category: 'IN-HOUSE DESIGN & BUILD',
    image: '/photos/offering-villas.jpg',
    tagline: '50+ Villas Built on Approved Land',
    copy: 'Homes built on approved land, supported by our own in-house architecture, construction, interiors, CCTV security, and home theatre teams.',
    tags: ['In-House Architecture', 'Quality Construction', 'Design to Handover'],
    linkText: 'Explore Villas',
  },
  {
    no: '03',
    title: 'Apartments',
    category: 'ONE TRUSTED DEVELOPER',
    image: '/photos/offering-apartments.jpg',
    tagline: 'Quality Construction from One Developer',
    copy: 'Residential apartment developments delivered with quality construction and end-to-end accountability from one trusted developer.',
    tags: ['Approved Land', 'Quality Construction', 'Start to Finish'],
    linkText: 'Explore Apartments',
  },
];

const ServicesSection = () => {
  return (
    <section
      id="living"
      className="scroll-mt-28 md:scroll-mt-32 bg-[#102c1c] px-6 py-24 text-white md:px-10 md:py-32 lg:px-14 relative overflow-hidden"
    >
      {/* Invisible anchor target for #offerings as well */}
      <span id="offerings" className="absolute -top-32" />

      {/* Smooth Cream-to-Forest Smudge Transition */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#f7f4ed] via-[#102c1c]/35 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#F7F4ED] via-[#102c1c]/35 to-transparent"
        aria-hidden="true"
      />

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-[#1d6b3e]/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-1/4 h-96 w-96 rounded-full bg-[#a9d4b5]/10 blur-3xl" />

      <div className="mx-auto max-w-[1500px] relative z-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D6B563]">
              WHAT WE BUILD
            </p>
            <h2 className="font-display max-w-4xl text-[clamp(2.6rem,5.2vw,5rem)] font-light leading-[0.94] tracking-[-0.05em]">
              From approved land to a finished home.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-6 text-white/75">
            One developer, from approved land to finished home — across DTCP-approved plots, villas, and apartments.
          </p>
        </div>

        {/* 3-Card Visual Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/15 bg-[#143924]/60 backdrop-blur-md overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-[#a9d4b5]/40 hover:shadow-[0_24px_48px_rgba(0,0,0,0.4)]"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0d2215]">
                  <img
                    src={item.image}
                    alt={`${item.title} by Tulasi Foundation`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#143924] via-transparent to-black/25" />

                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full border border-white/20 bg-[#102c1c]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d8f1dc] backdrop-blur-md">
                      {item.no} · {item.title}
                    </span>
                  </div>

                  <div className="absolute right-4 top-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-[#102c1c]/70 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-[#a9d4b5] group-hover:bg-[#a9d4b5] group-hover:text-[#102c1c]">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6B563]">
                    {item.category}
                  </div>
                  <h3 className="font-display text-3xl font-light tracking-tight text-white group-hover:text-[#a9d4b5] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#d8f1dc]/90 mb-4">
                    {item.tagline}
                  </p>
                  <p className="text-sm leading-relaxed text-white/70 mb-6">
                    {item.copy}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/80"
                      >
                        <CheckCircle2 size={11} className="text-[#a9d4b5]" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 p-6 pt-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#a9d4b5] transition-all group-hover:text-white"
                >
                  <span>{item.linkText}</span>
                  <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
