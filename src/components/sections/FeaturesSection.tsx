import { memo } from 'react';
import { AlertCircle, BellRing, Clock, ShieldCheck, Signal } from 'lucide-react';
import { FEATURES_CONTENT, type FeatureItem } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const FEATURE_ICONS: Record<FeatureItem['icon'], typeof AlertCircle> = {
  sos: AlertCircle,
  signal: Signal,
  community: ShieldCheck,
  timer: Clock,
  updates: BellRing,
};

export const FeaturesSection = memo(function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-t border-safen-border/60 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="features-heading"
            title={FEATURES_CONTENT.heading}
            subtitle={FEATURES_CONTENT.subheading}
          />
        </Reveal>

        {/* 3 cards on top row, 2 cards cleanly centered on bottom row on desktop */}
        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {FEATURES_CONTENT.items.map((item, index) => {
            const Icon = FEATURE_ICONS[item.icon];
            const isSos = item.accent === 'sos';
            const desktopSpanClass =
              index < 3
                ? 'lg:col-span-2'
                : index === 3
                  ? 'lg:col-span-2 lg:col-start-2'
                  : 'lg:col-span-2 lg:col-start-4';

            return (
              <Reveal
                key={item.title}
                delayMs={index * 75}
                className={desktopSpanClass}
              >
                <article className="group h-full rounded-2xl border border-safen-border/80 bg-safen-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-safen-mintBorder hover:bg-white hover:shadow-card-hover sm:p-7">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                      isSos
                        ? 'bg-red-100 text-safen-sos'
                        : 'bg-safen-mint text-safen-emerald'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 font-display text-lg font-bold text-safen-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-safen-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
});
