import React from 'react';
import { Link } from 'react-router-dom';
import { offices } from '../config/contact';
import { companyData } from '../data/companyData';

const Footer = () => (
  <footer className="bg-[#dce8dd] px-6 pb-10 pt-16 text-[#102c1c] sm:pb-8 md:px-10 lg:px-14">
    <div className="mx-auto max-w-[1500px]">
      <div className="grid gap-12 border-b border-[#102c1c]/15 pb-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#1d6b3e]">
            {companyData.name} · {companyData.tagline}
          </p>
          <p className="font-display mt-5 max-w-2xl text-[clamp(2.2rem,4.4vw,4.4rem)] font-light leading-[0.94] tracking-[-0.05em]">
            Plots, villas and apartments built around honest dealing.
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#4d5c52]">
            {companyData.experienceYears} years in real estate across Kanyakumari, now expanding to Chennai.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5c6860]">
              Quick Links
            </p>
            <div className="space-y-2.5 text-sm">
              <Link className="block hover:text-[#1d6b3e] transition-colors" to="/">
                Home
              </Link>
              <Link className="block hover:text-[#1d6b3e] transition-colors" to="/about">
                About Us
              </Link>
              <Link className="block hover:text-[#1d6b3e] transition-colors" to="/projects">
                Our Projects
              </Link>
              <Link className="block hover:text-[#1d6b3e] transition-colors" to="/partnership">
                Partner With Us
              </Link>
              <Link className="block hover:text-[#1d6b3e] transition-colors" to="/contact">
                Contact Us
              </Link>
            </div>
          </div>

          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5c6860]">
              Offerings &amp; Models
            </p>
            <div className="space-y-2.5 text-sm">
              <a className="block hover:text-[#1d6b3e] transition-colors" href="/#living">
                Plots
              </a>
              <a className="block hover:text-[#1d6b3e] transition-colors" href="/#living">
                Villas
              </a>
              <a className="block hover:text-[#1d6b3e] transition-colors" href="/#living">
                Apartments
              </a>
              <Link className="block hover:text-[#1d6b3e] transition-colors" to="/partnership">
                Joint Venture
              </Link>
              <Link className="block hover:text-[#1d6b3e] transition-colors" to="/partnership">
                Outright Purchase
              </Link>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5c6860]">
                Nagercoil Office
              </p>
              <div className="space-y-1 text-xs leading-5 text-[#3d5345]">
                <p className="font-semibold text-[#102c1c]">
                  {offices.nagercoil.name} ({offices.nagercoil.designation})
                </p>
                <a
                  className="block hover:text-[#1d6b3e] transition-colors"
                  href={`tel:${offices.nagercoil.phoneRaw}`}
                >
                  {offices.nagercoil.phone}
                </a>
                <a
                  className="block hover:text-[#1d6b3e] transition-colors break-all"
                  href={`mailto:${offices.nagercoil.email}`}
                >
                  {offices.nagercoil.email}
                </a>
                <p>{offices.nagercoil.address}</p>
              </div>
            </div>

            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5c6860]">
                Chennai Office
              </p>
              <div className="space-y-1 text-xs leading-5 text-[#3d5345]">
                <p className="font-semibold text-[#102c1c]">
                  {offices.chennai.name} ({offices.chennai.designation})
                </p>
                <a
                  className="block hover:text-[#1d6b3e] transition-colors"
                  href={`tel:${offices.chennai.phoneRaw}`}
                >
                  {offices.chennai.phone}
                </a>
                <a
                  className="block hover:text-[#1d6b3e] transition-colors break-all"
                  href={`mailto:${offices.chennai.email}`}
                >
                  {offices.chennai.email}
                </a>
                <p>{offices.chennai.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 py-6 pr-16 text-xs text-[#5c6860] sm:flex-row sm:items-center sm:justify-between sm:pr-28 lg:pr-24">
        <span>© {new Date().getFullYear()} {companyData.name}. All rights reserved.</span>
        <span>{companyData.website} · Kanyakumari &amp; Chennai</span>
      </div>
    </div>
  </footer>
);

export default Footer;
