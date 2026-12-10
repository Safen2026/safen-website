const WAITLIST_URL = 'https://safen-waitlist.vercel.app';

/**
 * Central site configuration.
 * Update waitlist URLs, support email, social links, or optional custom image paths here.
 */
export const siteConfig = {
  brandName: 'SAFEN',
  tagline: 'Safe Nigeria. A Safer You.',
  copyrightYear: 2026,

  // Live waitlist URL (used for both app early access and Panic Button launch updates)
  waitlistUrl: WAITLIST_URL,
  hardwareWaitlistUrl: WAITLIST_URL,

  // Support & partnership email (used for mailto fallback and display)
  supportEmail: 'Safentechnologies94@gmail.com',
  partnersEmail: 'Safentechnologies94@gmail.com',

  // Optional endpoint (e.g., Formspree / public Supabase Edge Function) to POST support & feedback directly.
  // Leave empty to use instant mailto + copy-to-clipboard fallback flow.
  supportFormEndpoint: '',

  // Brand mark & optional custom screenshot overrides inside /public
  media: {
    brandLogo: '/logo-tight.png',
    heroBackground: '/hero-bg.jpg',
    heroBackgroundMobile: '/hero-bg-mobile.jpg',
    heroPrimaryScreen: '',
    heroSecondaryScreen: '',
    panicButtonImage: '',
  },

  socials: {
    twitter: 'https://x.com/safennigeria',
    instagram: 'https://instagram.com/safennigeria',
    linkedin: 'https://linkedin.com/company/safen-nigeria',
  },
} as const;
