import { useEffect } from 'react';
import { Check, CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import {
  type InquiryTopic,
  MAX_EMAIL_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  useSupportForm,
} from '../../hooks/useSupportForm';
import { ModalShell } from '../ui/ModalShell';

interface SupportModalProps {
  isOpen: boolean;
  initialTopic: InquiryTopic;
  onClose: () => void;
}

const TOPICS: { value: InquiryTopic; label: string }[] = [
  { value: 'support', label: 'Customer Support' },
  { value: 'feedback', label: 'Feedback' },
  { value: 'partnership', label: 'Partnership' },
];

export function SupportModal({ isOpen, initialTopic, onClose }: SupportModalProps) {
  const {
    values,
    status,
    errorMessage,
    copied,
    targetEmail,
    updateField,
    submit,
    reset,
    mailtoHref,
    copyInquiryText,
  } = useSupportForm(initialTopic);

  useEffect(() => {
    if (isOpen) {
      reset(initialTopic);
    }
  }, [isOpen, initialTopic, reset]);

  const handleTopicKeyDown = (event: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TOPICS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + TOPICS.length) % TOPICS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = TOPICS.length - 1;
    else return;

    event.preventDefault();
    updateField('topic', TOPICS[nextIndex].value);
  };

  return (
    <ModalShell
      isOpen={isOpen}
      titleId="support-modal-title"
      closeLabel="Close support dialog"
      onClose={onClose}
      maxWidthClass="max-w-lg"
    >
      <div className="p-5 sm:p-8">
        <span className="inline-flex items-center rounded-full bg-safen-mint px-3 py-1 text-[11px] font-bold tracking-wider text-safen-forestDeep">
          SAFEN CARE &amp; PARTNERSHIPS
        </span>
        <h2
          id="support-modal-title"
          className="mt-2.5 font-display text-xl font-extrabold text-safen-ink sm:mt-3 sm:text-2xl"
        >
          Talk to Our Team
        </h2>
        <p className="mt-1 text-xs text-safen-muted sm:mt-1.5 sm:text-sm">
          Share feedback, ask a question, or discuss partnering with SAFEN.
        </p>

        {status === 'success' ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 rounded-2xl border border-safen-mintBorder bg-safen-mintSoft p-6 text-center"
          >
            <CheckCircle2
              className="mx-auto h-10 w-10 text-safen-emerald"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-display text-lg font-bold text-safen-forestDeep">
              {siteConfig.supportFormEndpoint ? 'Message Sent' : 'Ready to Send'}
            </h3>
            <p className="mt-1 text-sm text-safen-muted">
              {siteConfig.supportFormEndpoint
                ? 'Thank you for reaching out. Our team will reply shortly.'
                : `Your email draft is ready. If your email app did not open automatically, use the buttons below to send to ${targetEmail}.`}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {!siteConfig.supportFormEndpoint && (
                <>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-safen-forest px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-safen-emerald focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safen-forest"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyInquiryText}
                    className="inline-flex items-center gap-1.5 rounded-full border border-safen-border bg-white px-4 py-2.5 text-xs font-semibold text-safen-ink hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safen-emerald"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-safen-emerald" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-safen-border bg-white px-5 py-2.5 text-xs font-semibold text-safen-ink hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safen-emerald"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
            {/* Hidden anti-spam honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="support-website">Leave blank</label>
              <input
                id="support-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.honeypot}
                onChange={(e) => updateField('honeypot', e.target.value)}
              />
            </div>

            {/* Accessible Topic Tablist */}
            <div>
              <span id="support-topic-label" className="mb-1.5 block text-xs font-semibold text-safen-ink">
                Topic
              </span>
              <div
                role="tablist"
                aria-labelledby="support-topic-label"
                className="flex flex-wrap gap-1.5 sm:grid sm:grid-cols-3 sm:gap-2"
              >
                {TOPICS.map((topic, index) => {
                  const active = values.topic === topic.value;
                  return (
                    <button
                      key={topic.value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => updateField('topic', topic.value)}
                      onKeyDown={(e) => handleTopicKeyDown(e, index)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safen-emerald ${
                        active
                          ? 'border-safen-emerald bg-safen-mintSoft text-safen-forestDeep'
                          : 'border-safen-border bg-white text-safen-muted hover:bg-slate-50'
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="support-name"
                  className="mb-1 block text-xs font-semibold text-safen-ink"
                >
                  Your Name
                </label>
                <input
                  id="support-name"
                  data-autofocus
                  type="text"
                  required
                  autoComplete="name"
                  maxLength={MAX_NAME_LENGTH}
                  value={values.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Chinedu Okafor"
                  className="w-full rounded-xl border border-safen-border bg-safen-surfaceCard px-3.5 py-2.5 text-sm text-safen-ink outline-none transition-colors focus:border-safen-emerald focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="support-email"
                  className="mb-1 block text-xs font-semibold text-safen-ink"
                >
                  Email Address
                </label>
                <input
                  id="support-email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={MAX_EMAIL_LENGTH}
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-safen-border bg-safen-surfaceCard px-3.5 py-2.5 text-sm text-safen-ink outline-none transition-colors focus:border-safen-emerald focus:bg-white"
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="support-message"
                  className="block text-xs font-semibold text-safen-ink"
                >
                  Message
                </label>
                <span className="text-[11px] text-safen-muted" aria-live="off">
                  {values.message.length} / {MAX_MESSAGE_LENGTH}
                </span>
              </div>
              <textarea
                id="support-message"
                rows={3}
                required
                maxLength={MAX_MESSAGE_LENGTH}
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder="Tell us how we can help or share your feedback..."
                className="w-full resize-none rounded-xl border border-safen-border bg-safen-surfaceCard px-3.5 py-2.5 text-sm text-safen-ink outline-none transition-colors focus:border-safen-emerald focus:bg-white"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                aria-live="assertive"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-safen-sos"
              >
                <p>{errorMessage}</p>
                {status === 'error' && (
                  <button
                    type="button"
                    onClick={copyInquiryText}
                    className="mt-2 inline-flex items-center gap-1 font-bold text-safen-forestDeep underline"
                  >
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>{copied ? 'Copied!' : 'Copy message to clipboard'}</span>
                  </button>
                )}
              </div>
            )}

            <div className="flex flex-col-reverse items-center justify-between gap-3 pt-1 sm:flex-row">
              <a
                href={`mailto:${targetEmail}`}
                className="text-xs font-medium text-safen-muted underline-offset-2 hover:text-safen-emerald hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safen-emerald"
              >
                Or email {targetEmail}
              </a>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-safen-forest px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-safen-emerald focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safen-forest disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </ModalShell>
  );
}
