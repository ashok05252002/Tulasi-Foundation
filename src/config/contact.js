/**
 * Tulasi Foundation - Central Contact Configuration
 * Verified against page 16 of the Tulasi Foundation presentation.
 */

export const offices = {
  nagercoil: {
    id: 'nagercoil',
    region: 'Kanyakumari · Head Office',
    city: 'Nagercoil',
    name: 'R. Subramanian',
    designation: 'Managing Director',
    phone: '+91 9443349064',
    phoneRaw: '919443349064',
    whatsappEnabled: true,
    email: 'contact@tulasifoundation.com',
    address: 'No. 21, Sargunavethi, West Colony, Nagercoil - 1.',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=No.+21+Sargunavethi+West+Colony+Nagercoil',
  },
  chennai: {
    id: 'chennai',
    region: 'Chennai Office',
    city: 'Chennai',
    name: 'T.T. Arasu',
    designation: 'Project Director',
    phone: '+91 9840240667',
    phoneRaw: '919840240667',
    // Do not assume the Chennai number is WhatsApp-enabled without confirmation
    whatsappEnabled: false,
    email: 'tt.arasu@yahoo.com',
    address: 'No. 26, 1st Floor, L Block, 26th Street, Anna Nagar East, Chennai – 600102.',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=No.+26+L+Block+26th+Street+Anna+Nagar+East+Chennai+600102',
  },
};

export const contactConfig = {
  phone: offices.nagercoil.phone,
  phoneRaw: offices.nagercoil.phoneRaw,
  whatsappNumber: offices.nagercoil.phoneRaw,
  email: offices.nagercoil.email,
  address: offices.nagercoil.address,
  chennaiPhone: offices.chennai.phone,
  chennaiPhoneRaw: offices.chennai.phoneRaw,
  chennaiEmail: offices.chennai.email,
  chennaiAddress: offices.chennai.address,
  website: 'www.tulasifoundation.com',
  workingHours: 'Monday – Saturday: 9:00 AM – 6:30 PM',
};

/**
 * Creates an encoded WhatsApp click-to-chat URL (Nagercoil / primary WhatsApp number)
 * @param {string} text - Message to prefill in WhatsApp
 * @returns {string} WhatsApp URL
 */
export const getWhatsAppUrl = (text = '') => {
  const cleanNumber = contactConfig.whatsappNumber.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
};

/**
 * Prepares a formatted WhatsApp message for a site visit request
 */
export const formatSiteVisitMessage = ({ name, phone, project, date, time }) => {
  return [
    'Hello Tulasi Foundation,',
    '',
    'I would like to schedule a site visit.',
    '',
    `Name: ${name || 'Not provided'}`,
    `Phone: ${phone || 'Not provided'}`,
    `Project: ${project || 'Not specified'}`,
    `Preferred Date: ${date || 'Flexible'}`,
    `Preferred Time: ${time || 'Flexible'}`,
    '',
    'Please confirm availability. Thank you!',
  ].join('\n');
};

/**
 * Prepares a formatted WhatsApp message for general project inquiry
 */
export const formatProjectInquiryMessage = (projectName = '') => {
  return [
    'Hello Tulasi Foundation,',
    '',
    projectName
      ? `I am interested in knowing more about ${projectName}. Could you please share the project details and availability?`
      : 'I would like to enquire about your residential plots, villas, and apartments.',
    '',
    'Thank you!',
  ].join('\n');
};

/**
 * Prepares a formatted landowner partnership enquiry message
 */
export const formatLandownerEnquiryMessage = (data) => {
  return [
    'Hello Tulasi Foundation,',
    '',
    'I would like to discuss a land partnership opportunity.',
    '',
    `Name: ${data.fullName || 'Not provided'}`,
    `Mobile: ${data.mobile || 'Not provided'}`,
    `Email: ${data.email || 'Not provided'}`,
    `Land Location: ${data.landLocation || 'Not provided'}`,
    `District: ${data.district || 'Not provided'}`,
    `Land Extent: ${data.landExtent || 'Not provided'} ${data.measurementUnit || ''}`.trim(),
    data.surveyNumber ? `Survey Number: ${data.surveyNumber}` : null,
    data.roadFrontage ? `Road Frontage: ${data.roadFrontage}` : null,
    data.landClassification ? `Land Classification: ${data.landClassification}` : null,
    `Title Document Availability: ${data.titleAvailability || 'Not specified'}`,
    `Preferred Partnership Model: ${data.partnershipModel || 'Not specified'}`,
    data.additionalInfo ? `Additional Information: ${data.additionalInfo}` : null,
  ]
    .filter(Boolean)
    .join('\n');
};
