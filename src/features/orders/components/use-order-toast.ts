'use client';

import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

import { useOncePerResult } from '@/components/common/use-once-per-result';
import { useRouter } from '@/i18n/navigation';

import type { OrderState } from '../order-request';

export function useOrderToast(sent: OrderState['sent'], afterSent: () => void) {
  const translate = useTranslations('form');
  const router = useRouter();

  useOncePerResult(sent, () => {
    const myOrders = {
      label: translate('myOrders'),
      onClick: () => router.push('/account?tab=orders'),
    };

    afterSent();
    toast.success(translate('sentTitle'), {
      description: translate('sent'),
      action: sent?.isSignedIn ? myOrders : undefined,
    });
  });
}
