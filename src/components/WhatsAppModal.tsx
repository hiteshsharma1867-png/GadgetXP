import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  initialMessage: string;
  onClose: () => void;
}

export function WhatsAppModal({ isOpen, initialMessage, onClose }: WhatsAppModalProps) {
  const [message, setMessage] = useState(initialMessage);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMessage(initialMessage);
    setCopied(false);
  }, [initialMessage, isOpen]);

  if (!isOpen) return null;

  const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md rounded-2xl bg-light-surface border border-light-outline-variant shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-success" aria-hidden="true" />
            <h2 id="wa-modal-title" className="font-headline text-xl text-light-on-surface">
              WhatsApp Order & Inquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp dialog"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <p className="text-sm text-light-on-surface-variant">
            Review or customize your message below, then launch WhatsApp directly or copy it.
          </p>

          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container p-3 text-sm text-light-on-surface focus:outline-none focus:border-success"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-light-outline-variant bg-light-surface py-3 px-4 text-sm font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-success" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy message</span>
                </>
              )}
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-success text-on-success py-3 px-4 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Open WhatsApp</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
