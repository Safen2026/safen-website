import { memo } from 'react';
import { HERO_CONTENT } from '../../data/landingData';
import { WaitlistButton } from '../ui/WaitlistButton';
import { HeroPhoneMockups } from './HeroPhoneMockups';

export const HeroSection = memo(function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-safen-forest text-white"
    >
      {/* Subtle layered radial highlights for visual depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left copy block */}
        <div className="animate-fade-up lg:col-span-6">
          {/* High-contrast mint pill badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-safen-mint px-3.5 py-1.5 text-xs font-bold tracking-wider text-safen-forestDeep shadow-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-safen-emerald" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-safen-emerald" />
            </span>
            <span>{HERO_CONTENT.badge}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
          >
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-safen-mint/90 sm:text-lg">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <WaitlistButton label={HERO_CONTENT.primaryCta} size="md" className="w-full sm:w-auto" />

            <a
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:text-base"
            >
              {HERO_CONTENT.secondaryCta}
            </a>
          </div>
        </div>

        {/* Right visual mockups */}
        <div className="animate-fade-up lg:col-span-6" style={{ animationDelay: '120ms' }}>
          <HeroPhoneMockups />
        </div>
      </div>
    </section>
  );
});
