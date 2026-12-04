import { memo } from 'react';
import { Mail } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import type { LegalDocKey } from '../../data/legalData';
import type { InquiryTopic } from '../../hooks/useSupportForm';
import { getSafeHref } from '../../utils/security';
import { SafenLogo } from '../ui/SafenLogo';

interface FooterProps {
  onOpenLegal: (doc: LegalDocKey) => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
}

export const Footer = memo(function Footer({ onOpenLegal, onOpenInquiry }: FooterProps) {
  const twitterHref = getSafeHref(siteConfig.socials.twitter);
  const instagramHref = getSafeHref(siteConfig.socials.instagram);

  return (
    <footer className="border-t border-white/10 bg-safen-forestDeep text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <SafenLogo size="sm" />

          {/* Functional footer navigation links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="rounded text-xs font-medium text-safen-mint/95 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="rounded text-xs font-medium text-safen-mint/95 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="rounded text-xs font-medium text-safen-mint/95 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Safety Disclaimer
            </button>
            <button
              type="button"
              onClick={() => onOpenInquiry('feedback')}
              className="rounded text-xs font-medium text-safen-mint/95 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Contact / Feedback
            </button>
          </nav>

          {/* Social & direct email circles */}
          <div className="flex items-center gap-3">
            <a
              href={twitterHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SAFEN on X (Twitter)"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-safen-mint transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SAFEN on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-safen-mint transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href={`mailto:${siteConfig.supportEmail}`}
              aria-label="Email SAFEN Support"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-safen-mint transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-safen-mint/85 sm:flex-row sm:items-center">
          <p>
            Copyright &copy; {siteConfig.copyrightYear} {siteConfig.brandName}. Built for Nigeria.
          </p>
          <p>
            Support:{' '}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="font-medium text-white underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {siteConfig.supportEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
});
