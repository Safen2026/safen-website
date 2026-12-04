import { memo } from 'react';
import { ArrowRight, Mail, MessageSquareHeart } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { CTA_CONTENT } from '../../data/landingData';
import type { InquiryTopic } from '../../hooks/useSupportForm';
import { Reveal } from '../ui/Reveal';
import { WaitlistButton } from '../ui/WaitlistButton';

interface CtaSectionProps {
  onOpenInquiry: (topic: InquiryTopic) => void;
}

export const CtaSection = memo(function CtaSection({ onOpenInquiry }: CtaSectionProps) {
  return (
    <section
      id="partner"
      aria-labelledby="cta-heading"
      className="bg-safen-forest py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="cta-heading"
            className="mx-auto max-w-xl font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
          >
            {CTA_CONTENT.heading}
          </h2>

          <div className="mt-7 flex justify-center">
            <WaitlistButton label={CTA_CONTENT.buttonLabel} size="md" />
          </div>
        </Reveal>

        {/* Partner bar matching Stitch layout */}
        <Reveal delayMs={100}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-safen-forestCard/80 px-5 py-4 text-left backdrop-blur-sm sm:flex-row sm:items-center sm:px-6 sm:py-5">
            <p className="text-sm font-medium text-safen-mint/95">{CTA_CONTENT.partnerPrompt}</p>
            <button
              type="button"
              onClick={() => onOpenInquiry('partnership')}
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-white transition-colors hover:text-safen-mint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>{CTA_CONTENT.partnerAction}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        {/* Customer Support & Feedback strip */}
        <Reveal delayMs={160}>
          <div
            id="support"
            className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-safen-forestDeep/60 px-5 py-4 text-left sm:flex-row sm:items-center sm:px-6"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-safen-mint">
                <MessageSquareHeart className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{CTA_CONTENT.supportPrompt}</p>
                <p className="text-xs text-safen-mint/75">
                  Send feedback, report an issue, or reach our support team directly.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenInquiry('support')}
                className="inline-flex items-center gap-1.5 rounded-full bg-safen-mint px-4 py-2 text-xs font-bold text-safen-forestDeep transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CTA_CONTENT.supportAction}</span>
              </button>

              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{siteConfig.supportEmail}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
});
