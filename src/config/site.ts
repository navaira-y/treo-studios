// Central site config — edit here, not across components.
// Booking URL comes from VITE_BOOKING_URL (see SETUP.md). Until it is set,
// booking buttons go to the contact form instead of a dead link.
export const SITE = {
  name: 'Treo Studios',
  email: 'treostudios@gmail.com',
  whatsappNumber: '+61 478 509 964',
  whatsappUrl: 'https://wa.me/61478509964?text=' + encodeURIComponent("Hi Treo Studios, I'd like to talk about a website, product or automation project."),
  location: 'Australia',
  businessHours: 'Monday–Friday · Australia time (AEST/AEDT)',
  responsePromise: 'We reply within 1 business day.',
  bookingUrl: (import.meta.env.VITE_BOOKING_URL as string | undefined)?.trim() || '',
};

export const bookingHref = SITE.bookingUrl || '/contact';
export const bookingLabel = SITE.bookingUrl ? 'Book a free intro call' : 'Book a free intro call';
