import { contacts } from '@/config/contacts';

export function buildWhatsappLink(message: string): string {
  const text = encodeURIComponent(message);

  return `https://wa.me/${contacts.whatsappNumber}?text=${text}`;
}
