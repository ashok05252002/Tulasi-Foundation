import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import {
  offices,
  getWhatsAppUrl,
  formatSiteVisitMessage,
} from '../config/contact';
import { mockProjects } from '../data/mockProjects';
import OfficeContactCard from './OfficeContactCard';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: mockProjects[0]?.name || 'AJRA Garden — Karunkulam',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = formatSiteVisitMessage({
      name: formData.name,
      phone: formData.phone,
      project: formData.project,
    });
    const url = getWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="scroll-mt-28 md:scroll-mt-32 bg-[#dce8dd] px-4 py-6 md:px-6 md:py-8">
      <div className="mx-auto max-w-[1560px] overflow-hidden rounded-[34px] bg-[#163a25] text-white">
        <div className="grid lg:grid-cols-[1.08fr_.92fr]">
          <div className="p-6 sm:p-7 md:p-12 lg:p-14 xl:p-16">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D6B563]">
              Start a conversation
            </p>
            <h2 className="font-display max-w-4xl text-[clamp(2.2rem,8vw,2.8rem)] font-light leading-[0.92] tracking-[-0.05em] sm:text-[clamp(2.8rem,5.8vw,5.4rem)]">
              See the project. Feel the place.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75">
              Connect with our Nagercoil head office or Chennai project office for project details, site visits, or land partnership discussions.
            </p>

            {/* Separate Office Contact Cards */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <OfficeContactCard office={offices.nagercoil} />
              <OfficeContactCard office={offices.chennai} />
            </div>
          </div>

          <div className="bg-[#fffdf8] p-6 text-[#102c1c] sm:p-7 md:p-12 lg:p-14">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#102c1c]">
                Schedule a Site Visit
              </p>
              <span className="rounded-full bg-[#1d6b3e]/10 px-3 py-1 text-[10px] font-semibold text-[#1d6b3e]">
                No Obligation
              </span>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <label className="block border-b border-[#102c1c]/18 pb-2">
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6e7a72]">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent text-base text-[#102c1c] outline-none placeholder:text-[#102c1c]/30"
                />
              </label>

              <label className="block border-b border-[#102c1c]/18 pb-2">
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6e7a72]">
                  Phone Number
                </span>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-transparent text-base text-[#102c1c] outline-none placeholder:text-[#102c1c]/30"
                />
              </label>

              <label className="block border-b border-[#102c1c]/18 pb-2">
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6e7a72]">
                  Email Address (Optional)
                </span>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent text-base text-[#102c1c] outline-none placeholder:text-[#102c1c]/30"
                />
              </label>

              <label className="block border-b border-[#102c1c]/18 pb-2">
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6e7a72]">
                  Interested In
                </span>
                <select
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  className="w-full appearance-none bg-transparent text-base text-[#102c1c] outline-none cursor-pointer"
                >
                  {mockProjects.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.status} · {p.location})
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                className="mt-4 flex w-full items-center justify-between rounded-full bg-[#1d6b3e] px-6 py-4 font-semibold text-white transition-colors hover:bg-[#102c1c] shadow-md"
              >
                <span>Continue on WhatsApp</span>
                <MessageSquare size={18} />
              </button>

              <p className="text-xs leading-5 text-[#7a857e]">
                Clicking Continue on WhatsApp prepares your visit request. Please click Send in WhatsApp to message our Nagercoil office directly.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
