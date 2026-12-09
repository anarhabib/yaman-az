import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { getAdminText } from '@/features/admin/admin-text.server';
import { Card, CardContent } from '@/components/ui/card';
import { requireStaff } from '@/features/admin/auth';
import { adminSections } from '@/features/admin/components/admin-sections';

export default async function DashboardPage() {
  const adminText = await getAdminText();
  const { user, role } = await requireStaff();
  const sections = adminSections.filter(
    (section) => role === 'admin' || !section.adminOnly,
  );

  return (
    <>
      <h1 className="mb-2 text-3xl">{adminText.dashboard.title}</h1>
      <p className="text-muted-foreground mb-6">
        {adminText.dashboard.signedInAs.replace('{email}', user.email ?? '')}
      </p>
      <ul className="grid gap-3 sm:grid-cols-3">
        {sections.map((section) => (
          <li key={section.href}>
            <Link href={section.href} className="group block rounded-3xl">
              <Card>
                <CardContent className="flex items-center justify-between gap-3 text-xl">
                  {adminText.sections[section.key]}
                  <ArrowRight className="ease-smooth-out transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transition-none" />
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
