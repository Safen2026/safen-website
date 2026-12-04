import { siteConfig } from '../config/siteConfig';

export type LegalDocKey = 'privacy' | 'terms' | 'disclaimer';

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalDocument {
  key: LegalDocKey;
  title: string;
  lastUpdated: string;
  summary: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    key: 'privacy',
    title: 'Privacy Policy',
    lastUpdated: 'December 2026',
    summary:
      'SAFEN is committed to protecting your personal information in accordance with the Nigeria Data Protection Act (NDPA). Your safety data belongs to you.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you join our waitlist, contact support, or use the SAFEN app, we collect only what is needed to deliver safety services: your name, phone number, email address, chosen emergency contacts, and location data strictly during active alerts or Safe Check-Ins.',
      },
      {
        heading: '2. When Location Is Shared',
        body: 'SAFEN never sells or publicly broadcasts your everyday movements. Live location is shared strictly with the emergency contacts (and optional nearby responders) you designate when an SOS alert or timed Safe Check-In is active.',
      },
      {
        heading: '3. Data Retention & Deletion',
        body: `You may request access to, correction of, or permanent deletion of your waitlist or account information at any time by emailing ${siteConfig.supportEmail}.`,
      },
    ],
  },
  terms: {
    key: 'terms',
    title: 'Terms & Conditions',
    lastUpdated: 'December 2026',
    summary:
      'By accessing the SAFEN website, joining the waitlist, or using SAFEN services, you agree to use the platform responsibly and lawfully.',
    sections: [
      {
        heading: '1. Service Availability',
        body: 'SAFEN is currently in early access rollout across Nigeria. Features, hardware availability, and coverage areas may evolve as we expand with partner networks.',
      },
      {
        heading: '2. Responsible Use',
        body: 'Emergency SOS alerts are intended strictly for genuine safety situations and user-initiated tests. Intentional false alarms or misuse that disrupts emergency contacts or community responders is prohibited.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'All SAFEN trademarks, visual assets, software, and hardware designs belong to SAFEN and may not be copied or redistributed without written permission.',
      },
    ],
  },
  disclaimer: {
    key: 'disclaimer',
    title: 'Emergency Safety Disclaimer',
    lastUpdated: 'December 2026',
    summary:
      'SAFEN is a personal safety coordination and alert tool designed to assist you during emergencies.',
    sections: [
      {
        heading: '1. Supplemental Safety Tool',
        body: 'SAFEN helps notify your emergency contacts and share situational details rapidly, but it does not replace official public emergency services (such as 112 in Nigeria), law enforcement, or medical ambulance dispatch.',
      },
      {
        heading: '2. Connectivity & Device Factors',
        body: 'While SAFEN is engineered to perform under challenging network conditions, successful delivery of alerts depends on device power, local cellular/carrier availability, and permissions granted on your phone.',
      },
    ],
  },
};
