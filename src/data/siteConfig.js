export const SITE_CONFIG = {
  brandName: 'RUSH Events',
  shortTagline: 'Where Events Go Smooth and Lucid',
  finalTagline: 'RUSH EVENTS – WHERE EVENTS GO SMOOTH AND LUCID.',
  footerTagline: 'PLAN • CELEBRATE • CREATE MEMORIES',
  logo: '/images/rush-logo.jpg',
  poster: '/images/rush-poster.jpg',
  phones: ['7569655815', '9652119367'],
  primaryWhatsApp: '917569655815',
  email: 'rushevents126@gmail.com',
  // Matches the exact handle displayed on the RUSH Events promotional poster.
  // Update here if needed.
  instagramHandle: '_rush_events_',
  instagramUrl: 'https://www.instagram.com/_rush_events_/',
  address: {
    line1: 'RUSH Events Studio',
    line2: 'Event Planning & Decor Specialists',
    cityState: 'Hyderabad, Telangana, India',
    hours: 'Open Daily • 9:00 AM – 9:30 PM',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Hyderabad,%20Telangana,%20India&t=&z=12&ie=UTF8&iwloc=&output=embed',
  },
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Our Events', to: '/events' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Our Services', to: '/services' },
    { label: 'Contact Us', to: '/contact' },
  ],
};

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.primaryWhatsApp}?text=${encoded}`;
}

export function buildBookingWhatsAppMessage(data, referenceId) {
  const lines = [
    `Hello RUSH Events! I would like to enquire about an event.`,
    referenceId ? `Reference ID: ${referenceId}` : null,
    ``,
    `*Customer Details*`,
    `Name: ${data.customerName}`,
    `Mobile: ${data.mobileNumber}`,
    `Email: ${data.email}`,
    ``,
    `*Event Details*`,
    `Category: ${data.eventCategory}`,
    `Subcategory: ${data.eventSubcategory}`,
    `Preferred Date: ${data.eventDate}`,
    `Location: ${data.eventLocation}`,
    `Expected Guests: ${data.guestCount}`,
    data.budget ? `Approximate Budget: ${data.budget}` : null,
    data.decorationPreferences ? `Decoration Preferences: ${data.decorationPreferences}` : null,
    ...(data.themeSpecificDetails
      ? Object.entries(data.themeSpecificDetails)
          .filter(([, val]) => val && String(val).trim())
          .map(([key, val]) => `${key}: ${val}`)
      : []),
    data.additionalRequirements ? `Additional Notes: ${data.additionalRequirements}` : null,
  ].filter(Boolean);
  return lines.join('\n');
}
