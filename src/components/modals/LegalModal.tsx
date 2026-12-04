import { LEGAL_DOCUMENTS, type LegalDocKey } from '../../data/legalData';
import { ModalShell } from '../ui/ModalShell';

interface LegalModalProps {
  activeDoc: LegalDocKey | null;
  onSelectDoc: (doc: LegalDocKey) => void;
  onClose: () => void;
}

const DOC_TABS: { key: LegalDocKey; label: string }[] = [
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'terms', label: 'Terms & Conditions' },
  { key: 'disclaimer', label: 'Safety Disclaimer' },
];

export function LegalModal({ activeDoc, onSelectDoc, onClose }: LegalModalProps) {
  const doc = activeDoc ? LEGAL_DOCUMENTS[activeDoc] : null;

  const handleTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % DOC_TABS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + DOC_TABS.length) % DOC_TABS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = DOC_TABS.length - 1;
    else return;

    event.preventDefault();
    onSelectDoc(DOC_TABS[nextIndex].key);
  };

  return (
    <ModalShell
      isOpen={Boolean(doc)}
      titleId="legal-modal-title"
      closeLabel="Close legal document"
      onClose={onClose}
      maxWidthClass="max-w-2xl"
    >
      {doc && (
        <div className="flex max-h-[85vh] flex-col overflow-hidden">
          <div className="border-b border-safen-border px-6 pb-4 pt-6 sm:px-8">
            <div role="tablist" aria-label="Legal documents" className="flex flex-wrap gap-2 pr-10">
              {DOC_TABS.map((tab, index) => {
                const selected = tab.key === activeDoc;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    data-autofocus={selected ? 'true' : undefined}
                    aria-selected={selected}
                    onClick={() => onSelectDoc(tab.key)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safen-emerald ${
                      selected
                        ? 'bg-safen-forest text-white'
                        : 'bg-safen-surface text-safen-muted hover:bg-safen-mintSoft hover:text-safen-forestDeep'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <h2
              id="legal-modal-title"
              className="mt-4 font-display text-2xl font-extrabold text-safen-ink"
            >
              {doc.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-safen-muted">
              Last updated: {doc.lastUpdated}
            </p>
          </div>

          <div className="overflow-y-auto px-6 py-5 sm:px-8" tabIndex={0}>
            <p className="rounded-xl bg-safen-mintSoft p-4 text-sm leading-relaxed text-safen-forestDeep">
              {doc.summary}
            </p>

            <div className="mt-5 space-y-5">
              {doc.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-display text-base font-bold text-safen-ink">
                    {section.heading}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-safen-muted">{section.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
