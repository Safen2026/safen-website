import { memo, useCallback, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_CONTENT } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export const FaqSection = memo(function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_CONTENT.items[0]?.id ?? '');
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleToggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  }, []);

  const handleKeyDown = useCallback((event: React.KeyboardEvent, index: number) => {
    const total = FAQ_CONTENT.items.length;
    let nextIndex = -1;

    if (event.key === 'ArrowDown') nextIndex = (index + 1) % total;
    else if (event.key === 'ArrowUp') nextIndex = (index - 1 + total) % total;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = total - 1;

    if (nextIndex >= 0) {
      event.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-safen-border/60 bg-safen-surface/50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="faq-heading"
            title={FAQ_CONTENT.heading}
            subtitle={FAQ_CONTENT.subheading}
          />
        </Reveal>

        <div className="mt-10 space-y-3 sm:mt-12">
          {FAQ_CONTENT.items.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <Reveal key={item.id} delayMs={index * 45}>
                <div
                  className={`rounded-2xl border bg-white transition-all duration-200 ${
                    isOpen
                      ? 'border-safen-mintBorder shadow-card'
                      : 'border-safen-border hover:border-safen-mintBorder/70'
                  }`}
                >
                  <h3>
                    <button
                      ref={(el) => {
                        buttonRefs.current[index] = el;
                      }}
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-display text-sm font-bold text-safen-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safen-emerald sm:px-6 sm:py-5 sm:text-base"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-safen-emerald transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-safen-muted sm:px-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
});
