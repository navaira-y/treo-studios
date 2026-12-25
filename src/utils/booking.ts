export const BOOKING_EVENT = 'open-booking-modal';

export const openBookingModal = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(BOOKING_EVENT));
  }
};
