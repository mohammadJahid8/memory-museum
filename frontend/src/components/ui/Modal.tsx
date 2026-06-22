import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

interface ModalProps {
  onClose: () => void;
  labelledBy?: string;
  children: ReactNode;
}

export function Modal({ onClose, labelledBy, children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-100 flex items-start justify-center overflow-y-auto bg-[rgba(44,39,34,0.5)] px-4 py-8 backdrop-blur-[3px] animate-fade"
      onMouseDown={onClose}
    >
      <div
        ref={panelRef}
        className="relative my-auto w-full max-w-230 rounded-2xl border border-line bg-card shadow-float outline-none animate-rise motion-reduce:animate-none"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
