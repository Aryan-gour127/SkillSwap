import React, { useEffect, useId } from 'react';
import { X } from 'lucide-react';

export const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-xl',
  showClose = true
}) => {
  const titleId = useId();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto overscroll-contain">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Box */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={!title ? 'Modal dialog' : undefined}
        className={`relative w-full ${maxWidth} bg-white border-2 border-charcoal-900 shadow-editorial-lg z-10 my-8 transform transition-all`}
      >
        {/* Editorial Top bar */}
        <div className="border-b-2 border-charcoal-900 bg-cream-200 px-5 py-3.5 flex items-center justify-between">
          <div>
            {title && <h3 id={titleId} className="font-display font-bold text-lg text-charcoal-900">{title}</h3>}
            {subtitle && <p className="font-mono text-xs text-charcoal-600 mt-0.5">{subtitle}</p>}
          </div>
          {showClose && (
            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="p-1.5 border border-charcoal-900 bg-white hover:bg-coral-500 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 max-h-[80vh] overflow-y-auto overscroll-contain">
          {children}
        </div>
      </div>
    </div>
  );
};
