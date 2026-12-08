'use client';

import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

import { useOncePerResult } from '@/components/common/use-once-per-result';

import type { AccountState } from '../form-state';

export function useSavedToast(state: AccountState, isEnabled?: boolean) {
  const translate = useTranslations('account.notices');
  const saved = isEnabled && state.notice ? state : undefined;

  useOncePerResult(saved, () => {
    if (state.notice) toast.success(translate(state.notice));
  });
}
