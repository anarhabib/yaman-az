import { adminText } from '../admin-text';

export const adminSections = [
  { href: '/admin/orders', label: adminText.sections.orders, adminOnly: false },
  {
    href: '/admin/customers',
    label: adminText.sections.customers,
    adminOnly: false,
  },
  { href: '/admin/tours', label: adminText.sections.tours, adminOnly: false },
  { href: '/admin/news', label: adminText.sections.news, adminOnly: false },
  { href: '/admin/info', label: adminText.sections.info, adminOnly: false },
  { href: '/admin/rates', label: adminText.sections.rates, adminOnly: false },
  {
    href: '/admin/partners',
    label: adminText.sections.partners,
    adminOnly: true,
  },
  { href: '/admin/bonus', label: adminText.sections.bonus, adminOnly: true },
  { href: '/admin/audit', label: adminText.sections.audit, adminOnly: true },
];
