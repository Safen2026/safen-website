export interface NavLinkItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface StepItem {
  stepNumber: string;
  title: string;
  description: string;
  icon: 'swipe' | 'send' | 'users';
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: 'sos' | 'signal' | 'community' | 'timer' | 'updates';
  accent: 'sos' | 'emerald';
}

export interface WhyItem {
  title: string;
  description: string;
  icon: 'nigeria' | 'privacy' | 'shield' | 'people';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'How It Works', href: '#how-it-works', sectionId: 'how-it-works' },
  { label: 'Features', href: '#features', sectionId: 'features' },
  { label: 'Device', href: '#device', sectionId: 'device' },
  { label: 'Why SAFEN', href: '#why-safen', sectionId: 'why-safen' },
  { label: 'FAQ', href: '#faq', sectionId: 'faq' },
];

export const HERO_CONTENT = {
  badge: 'EARLY ACCESS · NIGERIA',
  headline: 'When Every Second Matters.',
  subheadline:
    'Alert the people you trust and reach help fast with SAFEN — calm, discreet protection built for everyday life across Nigeria, even when your connection is weak.',
  primaryCta: 'Join the Waitlist',
  secondaryCta: 'See How It Works',
} as const;

export const HOW_IT_WORKS = {
  heading: 'How SAFEN Works',
  subheading: 'Designed to bring protection within reach — calmly, quickly, and reliably.',
  steps: [
    {
      stepNumber: 'STEP 1',
      title: 'Activate in One Swipe',
      description:
        'Swipe the emergency bar on your screen or press the SAFEN Panic Button to start an alert right away.',
      icon: 'swipe',
    },
    {
      stepNumber: 'STEP 2',
      title: 'Your Alert Goes Out',
      description:
        'Your trusted contacts receive your emergency alert and live location immediately — no long calls or typing needed.',
      icon: 'send',
    },
    {
      stepNumber: 'STEP 3',
      title: 'Help Responds Together',
      description:
        'Your chosen contacts and nearby verified SAFEN members stay updated in real time so help knows exactly where you are.',
      icon: 'users',
    },
  ] satisfies StepItem[],
};

export const FEATURES_CONTENT = {
  heading: 'Built for Real Emergencies and Everyday Peace of Mind',
  subheading: 'Every tool in SAFEN works quietly in the background until the moment you need it.',
  items: [
    {
      title: 'One-Swipe SOS & Automatic Recording',
      description:
        'Trigger an alert in seconds while your phone captures what is happening around you so nothing crucial is missed.',
      icon: 'sos',
      accent: 'sos',
    },
    {
      title: 'Reliable Even When Network Is Weak',
      description:
        'Built for real Nigerian mobile conditions so your alert still finds a way through when data is slow or unstable.',
      icon: 'signal',
      accent: 'emerald',
    },
    {
      title: 'Private or Community Help',
      description:
        'Stay in control: notify only your trusted emergency contacts, or also alert nearby verified SAFEN members when you need extra eyes.',
      icon: 'community',
      accent: 'emerald',
    },
    {
      title: 'Safe Check-In Timer',
      description:
        'Heading out late or taking a trip? Set a check-in timer. If you do not mark yourself safe in time, your contacts are alerted automatically.',
      icon: 'timer',
      accent: 'emerald',
    },
    {
      title: 'Local Safety Updates',
      description:
        'Stay aware of verified safety notices, road incidents, and community alerts happening around your area in Nigeria.',
      icon: 'updates',
      accent: 'emerald',
    },
  ] satisfies FeatureItem[],
};

export const DEVICE_CONTENT = {
  badge: 'COMING SOON',
  heading: 'The SAFEN Panic Button — Protection Even Without Your Phone.',
  description:
    'A compact, discreet wearable you can clip to your bag, keys, or pocket. Press it once to send an alert when pulling out your phone is not safe or possible.',
  ctaLabel: 'Get Notified When It Launches',
} as const;

export const WHY_SAFEN_CONTENT = {
  heading: 'Why SAFEN?',
  subheading: 'Personal safety designed around how life in Nigeria actually works.',
  reasons: [
    {
      title: 'Made for Nigerian Realities',
      description:
        'Designed for everyday road commutes, power cuts, and patchy mobile coverage across Nigerian cities and highways.',
      icon: 'nigeria',
    },
    {
      title: 'Privacy You Control',
      description:
        'Your live location is never broadcast casually. It only shares with the people you pick during an active alert or check-in.',
      icon: 'privacy',
    },
    {
      title: 'Prevention + Fast Response',
      description:
        'Check-in timers and local safety updates help you avoid trouble early, while one-swipe SOS gets word out fast when seconds count.',
      icon: 'shield',
    },
    {
      title: 'Built for Everyone Across Nigeria',
      description:
        'Made for daily commuters, students, families, solo travellers, and businesses across every state.',
      icon: 'people',
    },
  ] satisfies WhyItem[],
};

export const FAQ_CONTENT = {
  heading: 'Frequently Asked Questions',
  subheading: 'Clear answers about how SAFEN protects you and respects your privacy.',
  items: [
    {
      id: 'is-safen-free',
      question: 'Is SAFEN free?',
      answer:
        'Yes. Core emergency SOS alerts, Safe Check-In timers, and local safety updates are free for everyone across Nigeria.',
    },
    {
      id: 'weak-connection',
      question: 'Does it still work when my internet connection is poor?',
      answer:
        'Yes. SAFEN is engineered for unreliable mobile coverage so your emergency alert and location can still reach your trusted contacts even when data is weak.',
    },
    {
      id: 'who-sees-alert',
      question: 'Who sees when I am having an emergency?',
      answer:
        'Only the trusted emergency contacts you choose — unless you turn on community help to also notify nearby verified SAFEN members.',
    },
    {
      id: 'location-privacy',
      question: 'Is my personal location kept private?',
      answer:
        'Completely. SAFEN does not track or display your everyday movements. Your live location is only shared when you start an SOS alert or Safe Check-In.',
    },
    {
      id: 'outside-lagos',
      question: 'Does SAFEN work outside Lagos?',
      answer:
        'Yes. SAFEN works nationwide across Nigeria — including Lagos, Abuja, Port Harcourt, Ibadan, Kano, Enugu, and beyond.',
    },
    {
      id: 'hardware-release',
      question: 'When will the physical SAFEN Panic Button be available?',
      answer:
        'The wearable SAFEN Panic Button is currently completing field testing. Join the waitlist to receive early-access updates before pre-orders open.',
    },
  ] satisfies FaqItem[],
};

export const CTA_CONTENT = {
  heading: 'Be the First to Experience a Safer Nigeria.',
  buttonLabel: 'Join the Waitlist',
  partnerPrompt: 'Are you a security team, campus, estate, or response organisation?',
  partnerAction: 'Partner with SAFEN',
  supportPrompt: 'Have a question, feedback, or need support?',
  supportAction: 'Message Support',
} as const;
