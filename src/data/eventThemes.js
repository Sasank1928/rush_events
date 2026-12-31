export const EVENT_THEMES = [
  {
    id: 'birthdays',
    label: 'Birthdays',
    shortLabel: 'Birthdays',
    bookingCategory: 'Birthday Celebrations',
    badge: 'Joyful & Festive Atmosphere',
    scriptLead: 'Celebrate Another',
    heading: 'Magical Birthday Celebration',
    subtitle: 'Balloons, golden confetti, bespoke cakes, and luminous decor tailored to every milestone.',
    description:
      'From whimsical first birthdays and dreamy surprise parties to champagne-and-gold adult milestone galas, our birthday studio wraps every corner in warmth, shimmer, and joyful wonder.',
    iconName: 'Cake',
    image: '/images/event-birthday.jpg',
    secondaryImages: [
      '/images/decor-balloon.jpg',
      '/images/hero-banner.jpg',
    ],
    atmosphere: 'confetti',
    isDarkSurface: false,
    palette: {
      canvas: 'linear-gradient(160deg, #FFF9F0 0%, #F5D5C1 42%, #FFF3DF 100%)',
      panelBg: 'rgba(255, 250, 242, 0.88)',
      accent: '#B76E79',
      accentStrong: '#650B20',
      gold: '#D4AF37',
      text: '#17100D',
      muted: '#5D4037',
      border: 'rgba(183, 110, 121, 0.45)',
      glow: 'rgba(245, 213, 193, 0.72)',
      heroOverlay:
        'linear-gradient(110deg, rgba(59, 7, 21, 0.78) 0%, rgba(101, 11, 32, 0.48) 52%, rgba(183, 110, 121, 0.25) 100%)',
      chipBg: 'rgba(183, 110, 121, 0.16)',
      chipText: '#650B20',
    },
    subcategories: [
      "Kids' Birthday Parties",
      'First Birthday Celebrations',
      'Surprise Birthday Parties',
      'Adult Birthday Celebrations',
      'Luxury Birthday Celebrations',
    ],
    bookingSubcategories: [
      'First Birthday',
      'Kids Birthday',
      'Surprise Birthday',
      'Adult Birthday',
      'Luxury Birthday',
    ],
    highlights: [
      {
        title: "Kids' Birthday Parties",
        description:
          'Playful yet refined balloon garlands, themed dessert tables, interactive entertainers, and keepsake photo walls.',
        tag: 'Fun & Whimsical',
        guests: '30 – 150 Guests',
      },
      {
        title: 'First Birthday Celebrations',
        description:
          'Soft ivory, peach, and champagne-gold storytelling setups with cake-smash corners and family lounge seating.',
        tag: 'Milestone',
        guests: '40 – 250 Guests',
      },
      {
        title: 'Surprise Birthday Parties',
        description:
          'Secret countdown coordination, dramatic reveal drapes, warm fairy lights, personalized signage, and candlelit styling.',
        tag: 'Curated Reveal',
        guests: '15 – 100 Guests',
      },
      {
        title: 'Adult Birthday Celebrations',
        description:
          'Elevated milestone styling for 21st, 30th, 40th, or 50th birthdays with bespoke bar lounges, music, and golden ambiance.',
        tag: 'Sophisticated',
        guests: '25 – 200 Guests',
      },
      {
        title: 'Luxury Birthday Celebrations',
        description:
          'Grand hotel ballrooms transformed with crystal chandeliers, bespoke floral towers, multi-tier cakes, and full concierge care.',
        tag: 'Signature Royal',
        guests: '80 – 500+ Guests',
      },
    ],
    atmosphereNote: 'Featuring floating champagne balloons, warm candlelit cake accents & drifting golden confetti.',
    decorFeatures: ['Organic Balloon Arches', 'Bespoke Cake Table', 'Golden Confetti Moments', 'Fairy Light Backdrop'],
    extraFormFields: [
      {
        key: 'Celebrant Name & Age',
        label: 'Celebrant Name & Turning Age',
        placeholder: 'e.g., Aarav — 1st Birthday',
      },
      {
        key: 'Cake & Balloon Palette',
        label: 'Preferred Cake / Balloon Style',
        placeholder: 'e.g., Champagne gold, ivory & soft peach',
      },
    ],
  },
  {
    id: 'weddings',
    label: 'Weddings',
    shortLabel: 'Weddings & Engagements',
    bookingCategory: 'Weddings and Engagements',
    badge: 'Royal & Romantic Atmosphere',
    scriptLead: 'Timeless Elegance for',
    heading: 'Weddings & Engagements',
    subtitle: 'Opulent burgundy drapes, lush ivory florals, golden mandaps, and fairy-lit aisles crafted with devotion.',
    description:
      'Every vow deserves a breathtaking canvas. From intimate engagement rings to grand multi-day wedding celebrations, Haldi, Mehendi, and starlit receptions, RUSH Events orchestrates timeless romance with flawless grace.',
    iconName: 'Heart',
    image: '/images/event-wedding.jpg',
    secondaryImages: [
      '/images/decor-floral.jpg',
      '/images/decor-haldi.jpg',
    ],
    atmosphere: 'sparkles',
    isDarkSurface: true,
    palette: {
      canvas: 'linear-gradient(155deg, #3B0715 0%, #650B20 48%, #28050E 100%)',
      panelBg: 'rgba(59, 7, 21, 0.72)',
      accent: '#D4AF37',
      accentStrong: '#F0D78C',
      gold: '#D4AF37',
      text: '#FFF3DF',
      muted: '#E8D2B5',
      border: 'rgba(212, 175, 55, 0.5)',
      glow: 'rgba(212, 175, 55, 0.36)',
      heroOverlay:
        'linear-gradient(110deg, rgba(23, 16, 13, 0.85) 0%, rgba(59, 7, 21, 0.62) 55%, rgba(101, 11, 32, 0.32) 100%)',
      chipBg: 'rgba(212, 175, 55, 0.18)',
      chipText: '#F0D78C',
    },
    subcategories: [
      'Wedding Planning',
      'Engagement Ceremonies',
      'Reception Events',
      'Pre-Wedding Celebrations',
      'Haldi and Mehendi Functions',
      'Anniversary Celebrations',
    ],
    bookingSubcategories: [
      'Engagement',
      'Wedding',
      'Reception',
      'Haldi',
      'Mehendi',
      'Pre-Wedding Celebration',
      'Anniversary',
    ],
    highlights: [
      {
        title: 'Wedding Planning',
        description:
          'End-to-end royal wedding coordination covering venues, guest hospitality, rituals, floral stages, and timeline mastery.',
        tag: 'Full Service',
        guests: '150 – 1,500+ Guests',
      },
      {
        title: 'Engagement Ceremonies',
        description:
          'Romantic ring-ceremony arches bathed in cream roses, baby’s breath, warm fairy lights, and gold monogram backdrops.',
        tag: 'Romantic',
        guests: '80 – 500 Guests',
      },
      {
        title: 'Reception Events',
        description:
          'Grand evening stage styling with burgundy silk draping, glowing chandeliers, couple seating, and concert-grade acoustics.',
        tag: 'Grand Gala',
        guests: '150 – 1,200 Guests',
      },
      {
        title: 'Pre-Wedding Celebrations',
        description:
          'Story-driven sangeet stages, cocktail soirées, and bridal showers styled in warm rose gold and champagne light.',
        tag: 'Curated',
        guests: '60 – 400 Guests',
      },
      {
        title: 'Haldi and Mehendi Functions',
        description:
          'Golden marigold-and-ivory canopies, woven floral swings, warm sunlit backdrops, and joyful traditional artistry.',
        tag: 'Heritage',
        guests: '50 – 350 Guests',
      },
      {
        title: 'Anniversary Celebrations',
        description:
          'Graceful silver, pearl, and golden jubilee dinners celebrating years of love with intimate florals and soft music.',
        tag: 'Cherished',
        guests: '30 – 300 Guests',
      },
    ],
    atmosphereNote: 'Featuring royal burgundy silk tones, sweeping floral arches & soft golden sparkles.',
    decorFeatures: ['Floral Wedding Arches', 'Velvet Stage Draping', 'Candlelit Aisles', 'Ceremony Coordination'],
    extraFormFields: [
      {
        key: 'Bride & Groom Names',
        label: 'Couple Names',
        placeholder: 'e.g., Priya & Arjun',
      },
      {
        key: 'Number of Functions',
        label: 'Functions Covered',
        placeholder: 'e.g., Haldi, Mehendi, Wedding & Reception',
      },
    ],
  },
  {
    id: 'private',
    label: 'Small Parties',
    shortLabel: 'Private Parties',
    bookingCategory: 'Small Parties and Private Celebrations',
    badge: 'Intimate & Warm Atmosphere',
    scriptLead: 'Curated Warmth for',
    heading: 'Small Parties & Private Gatherings',
    subtitle: 'Candlelit dining tables, warm ambient glow, minimal floral poetry, and effortless hospitality.',
    description:
      'Sometimes the most cherished memories happen around one glowing table. We style intimate house parties, rooftop dinners, milestone reunions, and private surprises with understated champagne-and-ivory sophistication.',
    iconName: 'Flame',
    image: '/images/event-private.jpg',
    secondaryImages: [
      '/images/decor-catering.jpg',
      '/images/about-craft.jpg',
    ],
    atmosphere: 'candles',
    isDarkSurface: false,
    palette: {
      canvas: 'linear-gradient(160deg, #F9EBD5 0%, #E8D2B5 48%, #FFF3DF 100%)',
      panelBg: 'rgba(255, 246, 234, 0.88)',
      accent: '#650B20',
      accentStrong: '#3B0715',
      gold: '#C49A36',
      text: '#17100D',
      muted: '#523B31',
      border: 'rgba(196, 154, 54, 0.45)',
      glow: 'rgba(212, 175, 55, 0.28)',
      heroOverlay:
        'linear-gradient(110deg, rgba(23, 16, 13, 0.82) 0%, rgba(59, 7, 21, 0.56) 52%, rgba(23, 16, 13, 0.34) 100%)',
      chipBg: 'rgba(101, 11, 32, 0.1)',
      chipText: '#650B20',
    },
    subcategories: [
      'House Parties',
      "Friends' Get-Togethers",
      'Private Dinner Parties',
      'Anniversary Parties',
      'Family Celebrations',
      'Surprise Parties',
    ],
    bookingSubcategories: [
      'House Party',
      "Friends' Get-Together",
      'Private Dinner Party',
      'Anniversary Party',
      'Family Celebration',
      'Surprise Party',
    ],
    highlights: [
      {
        title: 'House Parties',
        description:
          'Home-to-lounge transformations with tasteful fairy lights, grazing tables, ambient sound, and warm seating corners.',
        tag: 'Cozy Chic',
        guests: '10 – 60 Guests',
      },
      {
        title: "Friends' Get-Togethers",
        description:
          'Laid-back luxury reunions featuring golden mocktail stations, acoustic vibes, Polaroid corners, and curated menus.',
        tag: 'Relaxed Luxury',
        guests: '12 – 50 Guests',
      },
      {
        title: 'Private Dinner Parties',
        description:
          'Bespoke linen tablescapes, brass taper candles, custom printed menus, burgundy roses, and seamless plating support.',
        tag: 'Candlelit',
        guests: '6 – 40 Guests',
      },
      {
        title: 'Anniversary Parties',
        description:
          'Romantic terrace or living-room setups crafted with memory galleries, rose-petal paths, and soft warm lighting.',
        tag: 'Intimate',
        guests: '2 – 60 Guests',
      },
      {
        title: 'Family Celebrations',
        description:
          'Baby showers, housewarmings, and milestone family feasts designed with warmth, comfort, and timeless charm.',
        tag: 'Heartfelt',
        guests: '20 – 120 Guests',
      },
      {
        title: 'Surprise Parties',
        description:
          'Discreet planning, timed lighting cues, hidden floral setups, and celebratory sparkle moments your loved one won’t forget.',
        tag: 'Unforgettable',
        guests: '10 – 75 Guests',
      },
    ],
    atmosphereNote: 'Featuring gentle flickering candlelight, warm ivory linen textures & golden ambient haze.',
    decorFeatures: ['Candlelit Tablescapes', 'Minimalist Florals', 'Ambient Lighting', 'Private Catering Coordination'],
    extraFormFields: [
      {
        key: 'Venue Setting',
        label: 'Setting Type',
        placeholder: 'e.g., Home living room, terrace, private villa',
      },
      {
        key: 'Dining Preference',
        label: 'Dining / Cuisine Vibe',
        placeholder: 'e.g., Sit-down dinner, grazing table, mocktail bar',
      },
    ],
  },
  {
    id: 'college',
    label: 'College Events',
    shortLabel: 'Social & College Events',
    bookingCategory: 'Social and College Events',
    badge: 'Energetic & Spotlight Atmosphere',
    scriptLead: 'Electric Energy for',
    heading: 'Social & College Events',
    subtitle: 'Golden concert lighting, high-energy stage production, DJ nights, and iconic campus memories.',
    description:
      'Turn every campus milestone into a festival everyone talks about all year. From packed cultural fests and electrifying DJ evenings to heartfelt farewells and lively freshers’ nights, we deliver smooth execution with unmistakable gold-and-burgundy flair.',
    iconName: 'Music',
    image: '/images/event-college.jpg',
    secondaryImages: [
      '/images/decor-lighting.jpg',
      '/images/hero-banner.jpg',
    ],
    atmosphere: 'spotlights',
    isDarkSurface: true,
    palette: {
      canvas: 'linear-gradient(155deg, #17100D 0%, #3B0715 52%, #1C0A0F 100%)',
      panelBg: 'rgba(23, 16, 13, 0.72)',
      accent: '#D4AF37',
      accentStrong: '#F0D78C',
      gold: '#D4AF37',
      text: '#FFF3DF',
      muted: '#E8D2B5',
      border: 'rgba(212, 175, 55, 0.48)',
      glow: 'rgba(212, 175, 55, 0.42)',
      heroOverlay:
        'linear-gradient(110deg, rgba(23, 16, 13, 0.88) 0%, rgba(59, 7, 21, 0.56) 55%, rgba(196, 154, 54, 0.18) 100%)',
      chipBg: 'rgba(212, 175, 55, 0.2)',
      chipText: '#F0D78C',
    },
    subcategories: [
      'College Fests',
      'Farewell Parties',
      "Freshers' Parties",
      'Cultural Events',
      'Annual Day Celebrations',
      'DJ Events',
      'Graduation Celebrations',
    ],
    bookingSubcategories: [
      'College Fest',
      'Farewell Party',
      "Freshers' Party",
      'Cultural Event',
      'Annual Day Celebration',
      'DJ Event',
      'Graduation Celebration',
    ],
    highlights: [
      {
        title: 'College Fests',
        description:
          'Main-stage production, crowd-flow logistics, artist management, sponsor booths, and dramatic warm-gold concert lighting.',
        tag: 'Flagship Fest',
        guests: '300 – 3,000+ Guests',
      },
      {
        title: 'Farewell Parties',
        description:
          'Emotional yet glamorous red-carpet evenings, title awards, photo booths, nostalgic reels, and high-energy after-parties.',
        tag: 'Red Carpet',
        guests: '100 – 800 Guests',
      },
      {
        title: "Freshers' Parties",
        description:
          'Bold welcome arches, interactive icebreakers, live DJ sets, golden spotlight floors, and sleek hospitality lounges.',
        tag: 'Welcome Night',
        guests: '100 – 900 Guests',
      },
      {
        title: 'Cultural Events',
        description:
          'Full audio-visual orchestration for dance, music, drama, and fashion showcases with seamless backstage cue management.',
        tag: 'Live Stage',
        guests: '200 – 2,000 Guests',
      },
      {
        title: 'DJ Events',
        description:
          'Concert-grade sound rigs, sweeping champagne-gold moving heads, haze effects, and crowd-safe event security.',
        tag: 'High Energy',
        guests: '150 – 2,500 Guests',
      },
      {
        title: 'Graduation Celebrations',
        description:
          'Elegant photo moments, golden celebratory stages, confetti send-offs, and refined after-ceremony socials.',
        tag: 'Milestone',
        guests: '100 – 1,000 Guests',
      },
    ],
    atmosphereNote: 'Featuring sweeping champagne-gold stage spotlights & warm burgundy concert haze.',
    decorFeatures: ['Concert Stage & Sound', 'Golden Spotlight Rigs', 'DJ & Artist Booking', 'Red-Carpet Entry'],
    extraFormFields: [
      {
        key: 'College / Club Name',
        label: 'College or Student Committee',
        placeholder: 'e.g., Cultural Club, ABC Engineering College',
      },
      {
        key: 'Audio / Stage Setup',
        label: 'Stage & DJ Requirements',
        placeholder: 'e.g., Full concert PA, LED backdrop, DJ console',
      },
    ],
  },
  {
    id: 'school',
    label: 'School Functions',
    shortLabel: 'School & College Functions',
    bookingCategory: 'School and College Functions',
    badge: 'Dignified & Ceremonial Atmosphere',
    scriptLead: 'Prestigious Staging for',
    heading: 'School & College Functions',
    subtitle: 'Velvet auditorium stages, gold-trimmed decor, disciplined schedules, and proud ceremonial moments.',
    description:
      'We partner with schools, colleges, and academic institutions to craft dignified, smoothly choreographed events—ensuring parents, faculty, and students enjoy every applause-filled moment with zero backstage stress.',
    iconName: 'GraduationCap',
    image: '/images/event-school.jpg',
    secondaryImages: [
      '/images/decor-stage.jpg',
      '/images/event-corporate.jpg',
    ],
    atmosphere: 'laurels',
    isDarkSurface: false,
    palette: {
      canvas: 'linear-gradient(160deg, #FFF3DF 0%, #F2E2C9 52%, #FFF9F0 100%)',
      panelBg: 'rgba(255, 250, 240, 0.92)',
      accent: '#650B20',
      accentStrong: '#3B0715',
      gold: '#C49A36',
      text: '#17100D',
      muted: '#4E3A30',
      border: 'rgba(101, 11, 32, 0.35)',
      glow: 'rgba(212, 175, 55, 0.25)',
      heroOverlay:
        'linear-gradient(110deg, rgba(59, 7, 21, 0.85) 0%, rgba(101, 11, 32, 0.54) 55%, rgba(23, 16, 13, 0.36) 100%)',
      chipBg: 'rgba(101, 11, 32, 0.1)',
      chipText: '#3B0715',
    },
    subcategories: [
      'Annual Day',
      'School Functions',
      'Graduation Ceremonies',
      'Prize Distribution',
      'Cultural Programs',
      'Educational Events',
    ],
    bookingSubcategories: [
      'Annual Day',
      'School Function',
      'Graduation Ceremony',
      'Prize Distribution',
      'Cultural Program',
      'Educational Event',
    ],
    highlights: [
      {
        title: 'Annual Day',
        description:
          'Complete auditorium transformation with burgundy stage curtains, sound checks, green-room flow, and lighting cues.',
        tag: 'Flagship',
        guests: '200 – 2,500 Guests',
      },
      {
        title: 'School Functions',
        description:
          'Investiture ceremonies, founders’ days, sports-day openings, and festive assemblies planned down to the minute.',
        tag: 'Structured',
        guests: '150 – 1,500 Guests',
      },
      {
        title: 'Graduation Ceremonies',
        description:
          'Formal stage architecture, gold podium dressing, family photo arches, and crisp procession coordination.',
        tag: 'Ceremonial',
        guests: '100 – 1,200 Guests',
      },
      {
        title: 'Prize Distribution',
        description:
          'Prestigious award tables, spotlight walk-ups, trophy displays, and dignified VIP guest seating arrangements.',
        tag: 'Honors',
        guests: '100 – 1,000 Guests',
      },
      {
        title: 'Cultural Programs',
        description:
          'Seamless stage transitions, mic coordination, thematic backdrops, and balanced theatrical warm lighting.',
        tag: 'Performances',
        guests: '150 – 2,000 Guests',
      },
      {
        title: 'Educational Events',
        description:
          'Science exhibitions, symposiums, workshops, and keynote seminars with polished signage and AV reliability.',
        tag: 'Academic',
        guests: '80 – 1,000 Guests',
      },
    ],
    atmosphereNote: 'Featuring dignified ivory-and-burgundy framing with subtle golden shimmer.',
    decorFeatures: ['Velvet Stage Draping', 'Podium & VIP Seating', 'Audio & Mic Management', 'Award Display Setups'],
    extraFormFields: [
      {
        key: 'Institution Name',
        label: 'School / Institution Name',
        placeholder: 'e.g., Heritage International School',
      },
      {
        key: 'Stage & Seating Scope',
        label: 'Stage / Auditorium Notes',
        placeholder: 'e.g., Indoor auditorium, 600 seats, podium + choir',
      },
    ],
  },
  {
    id: 'corporate',
    label: 'Corporate',
    shortLabel: 'Corporate Events',
    bookingCategory: 'Corporate Events',
    badge: 'Executive & Refined Atmosphere',
    scriptLead: 'Executive Precision for',
    heading: 'Corporate Events & Galas',
    subtitle: 'Architectural gold staging, branded hospitality, seamless conferences, and unforgettable award nights.',
    description:
      'Present your brand with poise and authority. RUSH Events designs corporate conferences, product launches, executive galas, and team-building retreats wrapped in composed cream, burgundy, and champagne-gold elegance.',
    iconName: 'Briefcase',
    image: '/images/event-corporate.jpg',
    secondaryImages: [
      '/images/decor-stage.jpg',
      '/images/decor-catering.jpg',
    ],
    atmosphere: 'minimal-gold',
    isDarkSurface: true,
    palette: {
      canvas: 'linear-gradient(160deg, #1E1310 0%, #3B0715 55%, #17100D 100%)',
      panelBg: 'rgba(28, 17, 15, 0.78)',
      accent: '#C49A36',
      accentStrong: '#F0D78C',
      gold: '#D4AF37',
      text: '#FFF9F0',
      muted: '#DFCAAE',
      border: 'rgba(212, 175, 55, 0.45)',
      glow: 'rgba(196, 154, 54, 0.28)',
      heroOverlay:
        'linear-gradient(110deg, rgba(23, 16, 13, 0.88) 0%, rgba(59, 7, 21, 0.6) 58%, rgba(23, 16, 13, 0.45) 100%)',
      chipBg: 'rgba(212, 175, 55, 0.16)',
      chipText: '#F0D78C',
    },
    subcategories: [
      'Corporate Meetings',
      'Product Launches',
      'Business Conferences',
      'Award Ceremonies',
      'Corporate Parties',
      'Team-Building Events',
    ],
    bookingSubcategories: [
      'Corporate Meeting',
      'Product Launch',
      'Business Conference',
      'Award Ceremony',
      'Corporate Party',
      'Team-Building Event',
    ],
    highlights: [
      {
        title: 'Corporate Meetings',
        description:
          'Refined boardroom hospitality, executive AV setups, crisp branding accents, and punctual refreshment service.',
        tag: 'Executive',
        guests: '15 – 150 Guests',
      },
      {
        title: 'Product Launches',
        description:
          'Dramatic reveal staging, champagne lighting cues, media photo zones, and curated guest gifting experiences.',
        tag: 'Brand Reveal',
        guests: '60 – 600 Guests',
      },
      {
        title: 'Business Conferences',
        description:
          'Multi-session coordination, registration desks, crystal-clear projection and sound, and VIP speaker lounges.',
        tag: 'Summit',
        guests: '100 – 1,500 Guests',
      },
      {
        title: 'Award Ceremonies',
        description:
          'Black-tie gala dining, gold-framed stage architecture, spotlight entrances, and live photography coverage.',
        tag: 'Gala Night',
        guests: '80 – 1,000 Guests',
      },
      {
        title: 'Corporate Parties',
        description:
          'Annual day celebrations, milestone mixers, and festive office galas with polished decor and upbeat entertainment.',
        tag: 'Networking',
        guests: '50 – 800 Guests',
      },
      {
        title: 'Team-Building Events',
        description:
          'Engaging off-site retreats, hosted activity arenas, curated catering stations, and effortless end-to-end logistics.',
        tag: 'Culture',
        guests: '25 – 500 Guests',
      },
    ],
    atmosphereNote: 'Featuring architectural metallic-gold accents & composed executive lighting.',
    decorFeatures: ['Branded Stage Design', 'Executive AV & Sound', 'Gala Table Styling', 'VIP Guest Hospitality'],
    extraFormFields: [
      {
        key: 'Company Name',
        label: 'Company / Organization',
        placeholder: 'e.g., Aurelia Technologies Pvt. Ltd.',
      },
      {
        key: 'Branding & AV Needs',
        label: 'Branding & AV Requirements',
        placeholder: 'e.g., Stage backdrop logo, wireless mics, LED screen',
      },
    ],
  },
];

export const THEME_MAP = Object.fromEntries(EVENT_THEMES.map((t) => [t.id, t]));
