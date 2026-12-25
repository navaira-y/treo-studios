// Central site config. Edit here, not across components.
const DEFAULT_BOOKING_URL = 'https://calendar.app.google/PDnYceuC3ephp4us9';

export const SITE = {
  name: 'Treo Studios',
  email: 'treostudios@gmail.com',
  whatsappNumber: '+61 478 509 964',
  whatsappUrl: 'https://wa.me/61478509964?text=' + encodeURIComponent("Hi Treo Studios, I'd like to talk about a website, product or automation project."),
  audience: 'growing businesses in the UK, US and Australia',
  responsePromise: 'We reply within 1 business day.',
  bookingUrl: (import.meta.env.VITE_BOOKING_URL as string | undefined)?.trim() || DEFAULT_BOOKING_URL,
};

export const bookingHref = SITE.bookingUrl;
export const bookingLabel = 'Book a free intro call';
