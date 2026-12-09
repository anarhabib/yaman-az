import { Mail, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ComponentType, SVGProps } from 'react';

import { contacts } from '@/config/contacts';
import { buildWhatsappLink } from '@/utils/whatsapp-link';

import { FacebookIcon, InstagramIcon, WhatsappIcon } from './brand-icons';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
type FooterLink = { href: string; label: string; icon: Icon };

// Icons only: the number, the e-mail and the address are written out on the
// contact page, so the footer does not repeat them as text.
function useFooterLinks(): FooterLink[] {
  const translate = useTranslations('contact');

  return [
    { href: contacts.phoneHref, label: contacts.phoneDisplay, icon: Phone },
    {
      href: buildWhatsappLink(translate('greeting')),
      label: 'WhatsApp',
      icon: WhatsappIcon,
    },
    { href: `mailto:${contacts.email}`, label: contacts.email, icon: Mail },
    { href: contacts.instagram, label: 'Instagram', icon: InstagramIcon },
    { href: contacts.facebook, label: 'Facebook', icon: FacebookIcon },
  ];
}

export function FooterContacts() {
  const links = useFooterLinks();

  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {links.map(({ href, label, icon: Icon }) => (
        <li key={href}>
          <a
            href={href}
            aria-label={label}
            title={label}
            className="hover:bg-primary hover:text-primary-foreground hover:border-primary grid size-11 place-items-center rounded-full border border-white/25 transition-colors"
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
