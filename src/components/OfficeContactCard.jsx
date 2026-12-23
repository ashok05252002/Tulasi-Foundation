import React from 'react';
import { ArrowUpRight, Mail, MapPin, MessageSquare, Navigation, Phone } from 'lucide-react';
import { getWhatsAppUrl } from '../config/contact';

const OfficeContactCard = ({ office, onEnquire }) => {
  const whatsappUrl = office.whatsappEnabled
    ? getWhatsAppUrl(`Hello Tulasi Foundation (${office.city} Office), I would like to enquire.`)
    : null;

  return (
    <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-5 sm:p-6 text-white backdrop-blur-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6B563]">
            {office.region}
          </p>
          <h3 className="font-display mt-1.5 text-xl font-medium text-white">
            {office.name}
          </h3>
          <p className="text-xs text-[#a9d4b5]">{office.designation}</p>
        </div>

        <a
          href={office.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get directions to ${office.city} office`}
          className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-[#D6B563] hover:text-[#D6B563]"
        >
          <Navigation size={11} />
          <span>Directions</span>
        </a>
      </div>

      <div className="mt-4 space-y-2.5 text-xs sm:text-sm text-white/85">
        <a
          href={`tel:${office.phoneRaw}`}
          className="flex items-center gap-2.5 transition-colors hover:text-[#D6B563]"
        >
          <Phone size={14} className="flex-shrink-0 text-[#a9d4b5]" />
          <span>{office.phone}</span>
        </a>

        <a
          href={`mailto:${office.email}`}
          className="flex items-center gap-2.5 break-all transition-colors hover:text-[#D6B563]"
        >
          <Mail size={14} className="flex-shrink-0 text-[#a9d4b5]" />
          <span>{office.email}</span>
        </a>

        <div className="flex items-start gap-2.5 text-white/75">
          <MapPin size={14} className="mt-0.5 flex-shrink-0 text-[#a9d4b5]" />
          <span>{office.address}</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
        <a
          href={`tel:${office.phoneRaw}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-white hover:text-[#10291D]"
        >
          <Phone size={12} />
          <span>Call {office.city}</span>
        </a>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#257318] px-3.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#1d6b3e]"
          >
            <MessageSquare size={12} />
            <span>WhatsApp</span>
          </a>
        )}

        {onEnquire && (
          <button
            type="button"
            onClick={() => onEnquire(office)}
            className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3.5 py-2 text-[11px] font-semibold text-white/90 transition-colors hover:border-[#D6B563] hover:text-[#D6B563]"
          >
            <span>Enquire</span>
            <ArrowUpRight size={12} />
          </button>
        )}
      </div>
    </div>
  );
};

export default OfficeContactCard;
