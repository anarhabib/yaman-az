import Form from 'next/form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { adminText } from '@/features/admin/admin-text';

export function CustomerSearch({ search }: { search: string }) {
  return (
    <Form action="/admin/customers" className="mb-4 flex gap-2">
      <Input
        key={search}
        type="search"
        name="q"
        defaultValue={search}
        aria-label={adminText.customers.search}
        placeholder={adminText.customers.search}
        className="max-w-sm"
      />
      <Button>{adminText.common.search}</Button>
    </Form>
  );
}
