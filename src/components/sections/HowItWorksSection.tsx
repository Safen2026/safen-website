import { memo } from 'react';
import { Radio, Smartphone, Users } from 'lucide-react';
import { HOW_IT_WORKS, type StepItem } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const STEP_ICONS: Record<StepItem['icon'], typeof Smartphone> = {
  swipe: Smartphone,
  send: Radio,
  users: Users,
};

export const HowItWorksSection = memo(function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="how-it-works-heading"
            title={HOW_IT_WORKS.heading}
            subtitle={HOW_IT_WORKS.subheading}
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-3 md:gap-6">
          {HOW_IT_WORKS.steps.map((step, index) => {
            const Icon = STEP_ICONS[step.icon];
            return (
              <Reveal key={step.stepNumber} delayMs={index * 90}>
                <article className="group h-full rounded-2xl border border-safen-border bg-safen-surfaceCard p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-safen-mintBorder hover:bg-white hover:shadow-card-hover sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-safen-mint text-safen-emerald transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold tracking-widest text-safen-emerald">
                      {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-safen-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-safen-muted">
                    {step.description}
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
