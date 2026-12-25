import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, CalendarCheck, Mail, X } from 'lucide-react';
import { SITE } from '../config/site';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const targets = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], iframe')
      ).filter((element) => element.offsetParent !== null);
      if (!targets.length) return;
      const first = targets[0];
      const last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      if (previous?.isConnected) previous.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="booking-backdrop" onMouseDown={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-heading"
        aria-describedby="booking-description"
        className="booking-dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="booking-dialog-scroll">
          <div className="booking-dialog-header">
            <div>
              <span className="editorial-kicker">FREE INTRO CALL</span>
              <h2 id="booking-heading">Book a time to talk.</h2>
            </div>
            <button ref={closeRef} type="button" className="booking-close" onClick={onClose} aria-label="Close booking popup">
              <X size={21} aria-hidden="true" />
            </button>
          </div>

          <p id="booking-description" className="booking-intro">
            Please book at least 24 hours ahead. We use that time to go through your business and understand it before we speak, so the call is useful from the first minute.
          </p>

          <ul className="booking-facts" aria-label="Call details">
            <li>30 minutes</li>
            <li>11am to 2pm US Eastern, every day</li>
            <li>Google Meet</li>
          </ul>

          <p className="booking-questions">
            The booking form asks for your company name, company website, what you would like to discuss, and what is not working in your business right now.
          </p>

          <div className="booking-frame-wrap">
            <iframe
              title="Book a free intro call with Treo Studios"
              src={SITE.bookingEmbedUrl}
              className="booking-frame"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <p className="booking-frame-note">If the calendar does not load here, use the booking page button below. It opens the same calendar in a new tab.</p>
        </div>

        <div className="booking-dialog-actions">
          <a className="booking-open" href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer">
            <CalendarCheck size={18} aria-hidden="true" />
            Open booking page
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="booking-email" href={`mailto:${SITE.email}?subject=${encodeURIComponent('Intro call with Treo Studios')}`}>
            <Mail size={17} aria-hidden="true" />
            Prefer email? {SITE.email}
          </a>
        </div>
      </div>
    </div>
  );
};
