import { useCallback, useMemo, useRef, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import {
  getSafeHref,
  isValidEmail,
  sanitizeMessage,
  sanitizeSingleLine,
} from '../utils/security';

export type InquiryTopic = 'support' | 'feedback' | 'partnership';

export interface SupportFormValues {
  name: string;
  email: string;
  topic: InquiryTopic;
  message: string;
  honeypot: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 150;
export const MAX_MESSAGE_LENGTH = 1000;
const REQUEST_TIMEOUT_MS = 12000;

const INITIAL_VALUES: SupportFormValues = {
  name: '',
  email: '',
  topic: 'support',
  message: '',
  honeypot: '',
};

const TOPIC_LABELS: Record<InquiryTopic, string> = {
  support: 'Customer Support',
  feedback: 'Product Feedback',
  partnership: 'Partnership Enquiry',
};

/**
 * Handles validation, sanitization, bot honeypot, double-submit prevention,
 * offline/timeout handling, and mailto/clipboard fallback for Support & Feedback.
 */
export function useSupportForm(defaultTopic: InquiryTopic = 'support') {
  const [values, setValues] = useState<SupportFormValues>({
    ...INITIAL_VALUES,
    topic: defaultTopic,
  });
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const submittingLockRef = useRef(false);

  const updateField = useCallback(
    <K extends keyof SupportFormValues>(field: K, value: SupportFormValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      if (errorMessage) setErrorMessage('');
    },
    [errorMessage],
  );

  const reset = useCallback((topic: InquiryTopic = 'support') => {
    setValues({ ...INITIAL_VALUES, topic });
    setStatus('idle');
    setErrorMessage('');
    setCopied(false);
    submittingLockRef.current = false;
  }, []);

  const sanitizedSnapshot = useMemo(() => {
    const cleanName = sanitizeSingleLine(values.name, MAX_NAME_LENGTH);
    const cleanEmail = sanitizeSingleLine(values.email, MAX_EMAIL_LENGTH);
    const cleanMessage = sanitizeMessage(values.message, MAX_MESSAGE_LENGTH);
    return {
      name: cleanName,
      email: cleanEmail,
      topic: values.topic,
      message: cleanMessage,
    };
  }, [values.name, values.email, values.topic, values.message]);

  const targetEmail =
    sanitizedSnapshot.topic === 'partnership'
      ? siteConfig.partnersEmail
      : siteConfig.supportEmail;

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `[SAFEN · ${TOPIC_LABELS[sanitizedSnapshot.topic]}] Message from ${sanitizedSnapshot.name || 'Website Visitor'}`,
    );
    const body = encodeURIComponent(
      `Name: ${sanitizedSnapshot.name}\nEmail: ${sanitizedSnapshot.email}\nTopic: ${TOPIC_LABELS[sanitizedSnapshot.topic]}\n\n${sanitizedSnapshot.message}`,
    );
    return getSafeHref(`mailto:${targetEmail}?subject=${subject}&body=${body}`, `mailto:${targetEmail}`);
  }, [sanitizedSnapshot, targetEmail]);

  const copyInquiryText = useCallback(async () => {
    const text = `To: ${targetEmail}\nTopic: ${TOPIC_LABELS[sanitizedSnapshot.topic]}\nFrom: ${sanitizedSnapshot.name} (${sanitizedSnapshot.email})\n\n${sanitizedSnapshot.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }, [sanitizedSnapshot, targetEmail]);

  const submit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      if (submittingLockRef.current) return;

      // Silent bot trap
      if (values.honeypot.trim().length > 0) {
        setStatus('success');
        return;
      }

      if (!sanitizedSnapshot.name || !sanitizedSnapshot.email || !sanitizedSnapshot.message) {
        setErrorMessage('Please enter your name, email address, and message.');
        return;
      }

      if (!isValidEmail(sanitizedSnapshot.email)) {
        setErrorMessage('Please enter a valid email address (for example, name@example.com).');
        return;
      }

      const safeEndpoint = siteConfig.supportFormEndpoint
        ? getSafeHref(siteConfig.supportFormEndpoint, '')
        : '';

      if (safeEndpoint && typeof navigator !== 'undefined' && !navigator.onLine) {
        setErrorMessage(
          `You appear to be offline. You can copy your message or email ${targetEmail} once reconnected.`,
        );
        setStatus('error');
        return;
      }

      submittingLockRef.current = true;
      setStatus('submitting');
      setErrorMessage('');

      try {
        if (safeEndpoint) {
          const controller = new AbortController();
          const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

          try {
            const response = await fetch(safeEndpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
              signal: controller.signal,
              body: JSON.stringify({
                name: sanitizedSnapshot.name,
                email: sanitizedSnapshot.email,
                topic: TOPIC_LABELS[sanitizedSnapshot.topic],
                message: sanitizedSnapshot.message,
              }),
            });

            if (!response.ok) {
              throw new Error('Request failed');
            }
          } finally {
            window.clearTimeout(timeoutId);
          }
        } else {
          window.location.href = mailtoHref;
        }

        setStatus('success');
      } catch {
        setStatus('error');
        setErrorMessage(
          `We could not send automatically right now. Please open your email app or copy your message below to send to ${targetEmail}.`,
        );
      } finally {
        submittingLockRef.current = false;
      }
    },
    [values.honeypot, sanitizedSnapshot, mailtoHref, targetEmail],
  );

  return {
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
  };
}
