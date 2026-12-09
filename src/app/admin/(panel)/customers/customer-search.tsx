import Form from 'next/form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAdminText } from '@/features/admin/admin-text';

type CustomerSearchProps = { search: string; onlyActive: boolean };

export function CustomerSearch({ search, onlyActive }: CustomerSearchProps) {
  const adminText = useAdminText();

  return (
    <Form
      action="/admin/customers"
      className="mb-4 flex flex-wrap items-center gap-2"
    >
      <Input
        key={search}
        type="search"
        name="q"
        defaultValue={search}
        aria-label={adminText.customers.search}
        placeholder={adminText.customers.search}
        className="max-w-sm"
      />
      <label className="flex min-h-11 items-center gap-2 text-sm">
        <input
          key={String(onlyActive)}
          type="checkbox"
          name="active"
          value="1"
          defaultChecked={onlyActive}
        />
        {adminText.customers.activeOnly}
      </label>
      <Button>{adminText.common.search}</Button>
    </Form>
  );
}
