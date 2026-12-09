'use client';

import { useState } from 'react';

import { AmountForm } from './amount-form';
import { CustomerLookup, type FoundCustomer } from './customer-lookup';

// Two steps: find the customer, then ask for an amount. A code from the
// address is used once; after that the worker scans or types the next one.
export function NewRequest({ initialCode }: { initialCode: string }) {
  const [customer, setCustomer] = useState<FoundCustomer | null>(null);
  const [startCode, setStartCode] = useState(initialCode);

  function found(next: FoundCustomer) {
    setStartCode('');
    setCustomer(next);
  }

  if (!customer) {
    return <CustomerLookup onFound={found} initialCode={startCode} />;
  }

  return <AmountForm customer={customer} onDone={() => setCustomer(null)} />;
}
