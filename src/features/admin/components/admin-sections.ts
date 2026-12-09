export const adminSections = [
  { href: '/admin/orders', key: 'orders', adminOnly: false },
  { href: '/admin/customers', key: 'customers', adminOnly: false },
  { href: '/admin/tours', key: 'tours', adminOnly: false },
  { href: '/admin/news', key: 'news', adminOnly: false },
  { href: '/admin/info', key: 'info', adminOnly: false },
  { href: '/admin/rates', key: 'rates', adminOnly: false },
  { href: '/admin/partners', key: 'partners', adminOnly: true },
  { href: '/admin/bonus', key: 'bonus', adminOnly: true },
  { href: '/admin/audit', key: 'audit', adminOnly: true },
] as const;
