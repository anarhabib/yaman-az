import Link from 'next/link';

import { signOut } from '../actions/session';

const links = [
  { href: '/admin/turlar', label: 'Turlar' },
  { href: '/admin/xeberler', label: 'Xəbərlər' },
  { href: '/admin/info', label: 'Info' },
  { href: '/admin/mezenne', label: 'Məzənnə' },
];

export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  const visible = isAdmin
    ? [...links, { href: '/admin/audit', label: 'Jurnal' }]
    : links;

  return (
    <header className="border-line bg-surface border-b">
      <div className="wrap flex flex-wrap items-center gap-x-6 py-2">
        <Link href="/admin" className="font-display font-bold">
          Yaman Admin
        </Link>
        <nav className="flex flex-wrap gap-x-5">
          {visible.map((link) => (
            <Link key={link.href} href={link.href} className="text-link">
              {link.label}
            </Link>
          ))}
        </nav>
        <form action={signOut} className="ml-auto">
          <button className="button-secondary">Çıxış</button>
        </form>
      </div>
    </header>
  );
}
