export const openWhatsAppModal = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-whatsapp-modal'));
  }
};
