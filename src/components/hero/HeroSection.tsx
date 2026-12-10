import { memo } from 'react';
import { siteConfig } from '../../config/siteConfig';
import { HERO_CONTENT } from '../../data/landingData';
import { WaitlistButton } from '../ui/WaitlistButton';
import { HeroPhoneMockups } from './HeroPhoneMockups';

export const HeroSection = memo(function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-safen-forest text-white"
    >
      {/* Full-bleed hero background image: dedicated portrait on mobile, widescreen on desktop */}
      {siteConfig.media.heroBackground && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none"
        >
          <picture className="block h-full w-full">
            {siteConfig.media.heroBackgroundMobile && (
              <source media="(max-width: 1023px)" srcSet={siteConfig.media.heroBackgroundMobile} />
            )}
            <img
              src={siteConfig.media.heroBackground}
              alt=""
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover object-top lg:object-[center_12%]"
            />
          </picture>
          {/* Smooth scrims: keep text accessible while showing the full background across the green section */}
          <div className="absolute inset-0 bg-gradient-to-b from-safen-forestDeep/80 via-safen-forest/55 to-safen-forestDeep/75 lg:bg-gradient-to-r lg:from-safen-forestDeep/90 lg:via-safen-forest/60 lg:to-safen-forest/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-safen-forest/50 via-transparent to-transparent lg:from-safen-forest/30" />
        </div>
      )}

      {/* Subtle layered radial highlights for visual depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-5 px-4 pb-8 pt-7 sm:gap-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left copy block */}
        <div className="animate-fade-up lg:col-span-6">
          {/* High-contrast mint pill badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-safen-mint px-3 py-1 text-[11px] font-bold tracking-wider text-safen-forestDeep shadow-sm sm:px-3.5 sm:py-1.5 sm:text-xs">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-safen-emerald" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-safen-emerald" />
            </span>
            <span>{HERO_CONTENT.badge}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-3.5 font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-white sm:mt-5 sm:text-4xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-safen-mint/90 sm:mt-4 sm:text-base lg:mt-5 lg:text-lg">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3 lg:mt-8 lg:gap-4">
            <WaitlistButton label={HERO_CONTENT.primaryCta} size="md" className="w-auto" />

            <a
              href="#how-it-works"
              className="inline-flex w-auto items-center justify-center rounded-full border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:py-3.5 sm:text-base"
            >
              {HERO_CONTENT.secondaryCta}
            </a>
          </div>
        </div>

        {/* Right visual mockups (compact on mobile with clean bottom padding) */}
        <div
          className="animate-fade-up flex h-[295px] justify-center sm:h-[370px] lg:col-span-6 lg:block lg:h-auto"
          style={{ animationDelay: '120ms' }}
        >
          <div className="origin-top scale-[0.62] sm:scale-[0.78] lg:scale-100">
            <HeroPhoneMockups />
          </div>
        </div>
      </div>
    </section>
  );
});
