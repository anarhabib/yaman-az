'use client';

import { useTranslations } from 'next-intl';

import type { PendingRedemption } from '../redemption-repository';
import { RedemptionItem } from './redemption-item';
import { usePendingRedemptions } from './use-pending-redemptions';

type RedemptionRequestsProps = { initial: PendingRedemption[] };

// Empty most of the time. The section appears when a partner asks.
export function RedemptionRequests({ initial }: RedemptionRequestsProps) {
  const translate = useTranslations('bonus.redemption');
  const requests = usePendingRedemptions(initial);

  return (
    <div aria-live="polite">
      {requests.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-xl">{translate('title')}</h2>
          <p className="text-muted-foreground">{translate('text')}</p>
          <ul className="flex flex-col gap-3">
            {requests.map((request) => (
              <RedemptionItem key={request.id} request={request} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
