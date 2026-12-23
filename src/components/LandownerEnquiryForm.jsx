import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageSquare, AlertCircle } from 'lucide-react';
import {
  formatLandownerEnquiryMessage,
  getWhatsAppUrl,
  offices,
} from '../config/contact';

const MEASUREMENT_UNITS = ['Sq. ft.', 'Cent', 'Acre'];
const PARTNERSHIP_OPTIONS = [
  'Joint Venture',
  'Outright Purchase',
  'Open to Both',
  'Need Guidance',
];
const TITLE_OPTIONS = [
  'Clear title documents available',
  'Documents in process / partial',
  'Need assistance reviewing documents',
];
const DISTRICT_OPTIONS = ['Kanyakumari', 'Chennai', 'Other Tamil Nadu District'];

const LandownerEnquiryForm = ({ preselectedModel = '' }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    landLocation: '',
    district: 'Kanyakumari',
    landExtent: '',
    measurementUnit: 'Cent',
    surveyNumber: '',
    roadFrontage: '',
    landClassification: '',
    titleAvailability: TITLE_OPTIONS[0],
    partnershipModel: preselectedModel || 'Open to Both',
    additionalInfo: '',
  });

  const [errors, setErrors] = useState({});
  const [preparedAction, setPreparedAction] = useState(null);

  useEffect(() => {
    if (preselectedModel && PARTNERSHIP_OPTIONS.includes(preselectedModel)) {
      setFormData((prev) => ({ ...prev, partnershipModel: preselectedModel }));
    }
  }, [preselectedModel]);

  const targetOffice =
    formData.district === 'Chennai' ? offices.chennai : offices.nagercoil;

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanDigits = formData.mobile.replace(/[^0-9]/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.landLocation.trim()) {
      nextErrors.landLocation = 'Please enter the land location or village/area.';
    }
    if (!formData.landExtent.trim()) {
      nextErrors.landExtent = 'Please enter the approximate land extent.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedAction) setPreparedAction(null);
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const message = formatLandownerEnquiryMessage(formData);
    const url = getWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    setPreparedAction({
      channel: 'whatsapp',
      office: offices.nagercoil,
    });
  };

  const handleEmailEnquiry = () => {
    if (!validate()) return;

    const subject = encodeURIComponent(
      `Land Partnership Enquiry — ${formData.landLocation} (${formData.district})`
    );
    const body = encodeURIComponent(formatLandownerEnquiryMessage(formData));
    window.location.href = `mailto:${targetOffice.email}?subject=${subject}&body=${body}`;
    setPreparedAction({
      channel: 'email',
      office: targetOffice,
    });
  };

  return (
    <section
      id="landowner-enquiry"
      className="scroll-mt-28 bg-[#F7F4ED] px-6 py-20 md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="overflow-hidden rounded-[32px] border border-[#10291D]/10 bg-white shadow-[0_20px_60px_rgba(16,41,29,0.06)]">
          <div className="grid lg:grid-cols-[0.88fr_1.12fr]">
            {/* Left Info Panel */}
            <div className="flex flex-col justify-between bg-[#10291D] p-6 text-white sm:p-10 lg:p-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D6B563]">
                  LANDOWNER ENQUIRY
                </p>
                <h2 className="font-display mt-4 text-3xl font-light leading-tight sm:text-4xl lg:text-5xl">
                  Let&apos;s Talk About Your Land.
                </h2>
                <p className="mt-5 text-sm leading-6 text-white/80 sm:text-base">
                  Share your land details to start a conversation with our team. No documents are uploaded or stored in your browser.
                </p>

                <div className="mt-8 rounded-2xl border border-white/15 bg-white/[0.05] p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6B563]">
                    Regional Routing ({formData.district})
                  </p>
                  <p className="mt-2 text-base font-semibold text-white">
                    {targetOffice.name} · {targetOffice.designation}
                  </p>
                  <p className="mt-1 text-xs text-white/75">{targetOffice.address}</p>
                  <div className="mt-3 space-y-1 text-xs text-[#a9d4b5]">
                    <p>Phone: {targetOffice.phone}</p>
                    <p>Email: {targetOffice.email}</p>
                  </div>
                </div>
              </div>

              <p className="mt-8 border-t border-white/15 pt-5 text-xs leading-5 text-white/65">
                Note: Submitting prepares your enquiry message for WhatsApp or your email client. Please send the prepared message there so our team receives it directly.
              </p>
            </div>

            {/* Right Form Panel */}
            <form onSubmit={handleWhatsAppSubmit} noValidate className="p-6 sm:p-10 lg:p-12">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label htmlFor="land-fullname" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#10291D]">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="land-fullname"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318] focus:ring-2 focus:ring-[#257318]/20"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle size={13} /> {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="land-mobile" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#10291D]">
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="land-mobile"
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={(e) => handleChange('mobile', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318] focus:ring-2 focus:ring-[#257318]/20"
                  />
                  {errors.mobile && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle size={13} /> {errors.mobile}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="land-email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#10291D]">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="land-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="name@example.com"
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318] focus:ring-2 focus:ring-[#257318]/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle size={13} /> {errors.email}
                    </p>
                  )}
                </div>

                {/* District */}
                <div>
                  <label htmlFor="land-district" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#10291D]">
                    District <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="land-district"
                    value={formData.district}
                    onChange={(e) => handleChange('district', e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318] focus:ring-2 focus:ring-[#257318]/20"
                  >
                    {DISTRICT_OPTIONS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Land Location */}
                <div>
                  <label htmlFor="land-location" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#10291D]">
                    Land Location <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="land-location"
                    type="text"
                    required
                    value={formData.landLocation}
                    onChange={(e) => handleChange('landLocation', e.target.value)}
                    placeholder="Area, town, or village name"
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318] focus:ring-2 focus:ring-[#257318]/20"
                  />
                  {errors.landLocation && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle size={13} /> {errors.landLocation}
                    </p>
                  )}
                </div>

                {/* Land Extent + Unit */}
                <div>
                  <label htmlFor="land-extent" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#10291D]">
                    Land Extent <span className="text-red-600">*</span>
                  </label>
                  <div className="mt-2 flex gap-2">
                    <input
                      id="land-extent"
                      type="text"
                      required
                      value={formData.landExtent}
                      onChange={(e) => handleChange('landExtent', e.target.value)}
                      placeholder="e.g. 50"
                      className="min-w-0 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318] focus:ring-2 focus:ring-[#257318]/20"
                    />
                    <select
                      aria-label="Measurement unit"
                      value={formData.measurementUnit}
                      onChange={(e) => handleChange('measurementUnit', e.target.value)}
                      className="shrink-0 rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-3 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318]"
                    >
                      {MEASUREMENT_UNITS.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.landExtent && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle size={13} /> {errors.landExtent}
                    </p>
                  )}
                </div>

                {/* Survey Number (Optional) */}
                <div>
                  <label htmlFor="land-survey" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6860]">
                    Survey Number (Optional)
                  </label>
                  <input
                    id="land-survey"
                    type="text"
                    value={formData.surveyNumber}
                    onChange={(e) => handleChange('surveyNumber', e.target.value)}
                    placeholder="e.g. 142/3A"
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318]"
                  />
                </div>

                {/* Road Frontage (Optional) */}
                <div>
                  <label htmlFor="land-frontage" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6860]">
                    Road Frontage (Optional)
                  </label>
                  <input
                    id="land-frontage"
                    type="text"
                    value={formData.roadFrontage}
                    onChange={(e) => handleChange('roadFrontage', e.target.value)}
                    placeholder="e.g. 30 ft road"
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318]"
                  />
                </div>

                {/* Land Classification (Optional) */}
                <div>
                  <label htmlFor="land-classification" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6860]">
                    Land Classification (Optional)
                  </label>
                  <input
                    id="land-classification"
                    type="text"
                    value={formData.landClassification}
                    onChange={(e) => handleChange('landClassification', e.target.value)}
                    placeholder="e.g. Residential / Dry land"
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318]"
                  />
                </div>

                {/* Title Document Availability */}
                <div>
                  <label htmlFor="land-title" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#10291D]">
                    Title Document Availability
                  </label>
                  <select
                    id="land-title"
                    value={formData.titleAvailability}
                    onChange={(e) => handleChange('titleAvailability', e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318]"
                  >
                    {TITLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Partnership Model */}
                <div className="sm:col-span-2">
                  <label htmlFor="land-model" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#10291D]">
                    Preferred Partnership Model
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {PARTNERSHIP_OPTIONS.map((option) => {
                      const active = formData.partnershipModel === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleChange('partnershipModel', option)}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                            active
                              ? 'border-[#257318] bg-[#257318] text-white'
                              : 'border-[#10291D]/15 bg-[#F7F4ED]/60 text-[#10291D] hover:border-[#257318]/50'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Information */}
                <div className="sm:col-span-2">
                  <label htmlFor="land-notes" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6860]">
                    Additional Information
                  </label>
                  <textarea
                    id="land-notes"
                    rows={3}
                    value={formData.additionalInfo}
                    onChange={(e) => handleChange('additionalInfo', e.target.value)}
                    placeholder="Share any landmarks, access notes, or preferred time to speak..."
                    className="mt-2 w-full rounded-xl border border-[#10291D]/20 bg-[#F7F4ED]/50 px-4 py-3 text-sm text-[#10291D] outline-none focus:border-[#257318]"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#257318] px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-md transition-colors hover:bg-[#10291D]"
                >
                  <MessageSquare size={16} />
                  <span>Prepare WhatsApp Enquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleEmailEnquiry}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#10291D]/25 bg-[#F7F4ED] px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#10291D] transition-colors hover:border-[#10291D] hover:bg-white"
                >
                  <Mail size={16} />
                  <span>Email {targetOffice.city} Office</span>
                </button>
              </div>

              {preparedAction && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#257318]/30 bg-[#E2EDDB]/70 p-4 text-xs leading-5 text-[#10291D]">
                  <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#257318]" />
                  <span>
                    {preparedAction.channel === 'whatsapp'
                      ? 'Your land enquiry message has been prepared in WhatsApp. Please click Send inside WhatsApp to deliver your details to our team.'
                      : `Your email draft has been prepared for our ${preparedAction.office.city} office (${preparedAction.office.email}). Please send the email in your mail client.`}
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandownerEnquiryForm;

