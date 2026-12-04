import { memo } from 'react';
import { Compass, Lock, ShieldAlert, Users } from 'lucide-react';
import { WHY_SAFEN_CONTENT, type WhyItem } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const WHY_ICONS: Record<WhyItem['icon'], typeof Compass> = {
  nigeria: Compass,
  privacy: Lock,
  shield: ShieldAlert,
  people: Users,
};

export const WhySafenSection = memo(function WhySafenSection() {
  return (
    <section
      id="why-safen"
      aria-labelledby="why-safen-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="why-safen-heading"
            title={WHY_SAFEN_CONTENT.heading}
            subtitle={WHY_SAFEN_CONTENT.subheading}
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
          {WHY_SAFEN_CONTENT.reasons.map((reason, index) => {
            const Icon = WHY_ICONS[reason.icon];
            return (
              <Reveal key={reason.title} delayMs={index * 80}>
                <article className="group flex h-full items-start gap-4 rounded-2xl border border-safen-border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-safen-mintBorder hover:shadow-card-hover sm:p-7">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-safen-mint text-safen-emerald transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-safen-ink sm:text-lg">
                      {reason.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-safen-muted">
                      {reason.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
});
