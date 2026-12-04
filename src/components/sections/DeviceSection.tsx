import { memo, useState } from 'react';
import { siteConfig } from '../../config/siteConfig';
import { DEVICE_CONTENT } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';
import { WaitlistButton } from '../ui/WaitlistButton';

/**
 * Studio-lit wearable SAFEN Panic Button visual on a matched dark-emerald studio card.
 * Falls back gracefully to the built-in studio render if a custom image fails to load.
 */
const PanicButtonShowcase = memo(function PanicButtonShowcase() {
  const [customFailed, setCustomFailed] = useState(false);

  if (siteConfig.media.panicButtonImage && !customFailed) {
    return (
      <div className="overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0A331E] to-[#051B0F] p-6 shadow-phone">
        <img
          src={siteConfig.media.panicButtonImage}
          alt="SAFEN wearable panic button"
          width={320}
          height={320}
          decoding="async"
          onError={() => setCustomFailed(true)}
          className="mx-auto aspect-square w-full max-w-[320px] rounded-2xl object-contain transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="Concept render of the compact wearable SAFEN Panic Button"
      className="group relative mx-auto flex aspect-square w-full max-w-[280px] items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0B361F] via-[#072414] to-[#04150C] p-6 shadow-phone sm:max-w-[360px] sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(74,222,128,0.16),transparent_65%)]"
      />

      <div
        aria-hidden="true"
        className="animate-pulse-ring absolute h-48 w-48 rounded-full border border-emerald-400/25"
      />

      <div aria-hidden="true" className="animate-float-slow relative flex flex-col items-center">
        <div className="-mb-3 h-7 w-12 rounded-t-full border-[5px] border-slate-500/80 bg-transparent shadow-inner" />

        <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 p-3 shadow-[0_24px_45px_rgba(0,0,0,0.65)] ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-105 sm:h-48 sm:w-48">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-slate-900 to-slate-800 p-4 shadow-inner ring-1 ring-black/60">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-b from-slate-800 to-slate-900 shadow-lg ring-2 ring-emerald-400/80">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#092917] shadow-inner ring-1 ring-emerald-300/30">
                <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-emerald-300/90">
                  SAFEN
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export const DeviceSection = memo(function DeviceSection() {
  return (
    <section
      id="device"
      aria-labelledby="device-heading"
      className="bg-safen-forest py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <Reveal className="lg:col-span-6">
          <span className="inline-flex items-center rounded-full bg-safen-mint px-3.5 py-1 text-xs font-bold tracking-wider text-safen-forestDeep">
            {DEVICE_CONTENT.badge}
          </span>

          <h2
            id="device-heading"
            className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.35rem]"
          >
            {DEVICE_CONTENT.heading}
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-safen-mint/95">
            {DEVICE_CONTENT.description}
          </p>

          <div className="mt-8">
            <WaitlistButton
              label={DEVICE_CONTENT.ctaLabel}
              href={siteConfig.hardwareWaitlistUrl}
              size="md"
              className="w-full sm:w-auto"
            />
          </div>
        </Reveal>

        <Reveal delayMs={120} className="lg:col-span-6">
          <PanicButtonShowcase />
        </Reveal>
      </div>
    </section>
  );
});
