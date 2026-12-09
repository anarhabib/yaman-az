'use client';

import { useState } from 'react';

import { AmountForm } from './amount-form';
import { CustomerLookup, type FoundCustomer } from './customer-lookup';

// Two steps: find the customer, then ask for an amount.
export function NewRequest() {
  const [customer, setCustomer] = useState<FoundCustomer | null>(null);

  if (!customer) return <CustomerLookup onFound={setCustomer} />;

  return <AmountForm customer={customer} onDone={() => setCustomer(null)} />;
}
