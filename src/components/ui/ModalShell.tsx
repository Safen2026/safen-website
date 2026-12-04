import { type ReactNode, useRef } from 'react';
import { X } from 'lucide-react';
import { useModalAccessibility } from '../../hooks/useModalAccessibility';

interface ModalShellProps {
  isOpen: boolean;
  titleId: string;
  closeLabel: string;
  onClose: () => void;
  maxWidthClass?: string;
  children: ReactNode;
}

/**
 * Shared accessible modal shell with focus trap, Escape closing, backdrop click close,
 * and consistent close button placement.
 */
export function ModalShell({
  isOpen,
  titleId,
  closeLabel,
  onClose,
  maxWidthClass = 'max-w-lg',
  children,
}: ModalShellProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useModalAccessibility(isOpen, dialogRef, onClose);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative max-h-[92dvh] w-full overflow-y-auto ${maxWidthClass} rounded-t-3xl border border-safen-border bg-white shadow-2xl outline-none sm:rounded-3xl`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safen-emerald"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {children}
      </div>
    </div>
  );
}
