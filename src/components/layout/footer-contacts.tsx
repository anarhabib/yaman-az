import { contacts } from '@/config/contacts';

const links = [
  { href: contacts.phoneHref, label: contacts.phoneDisplay },
  { href: `mailto:${contacts.email}`, label: contacts.email },
  { href: contacts.instagram, label: 'Instagram' },
  { href: contacts.facebook, label: 'Facebook' },
];

export function FooterContacts() {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className="text-link">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
