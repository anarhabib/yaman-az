import { useLocale, useTranslations } from 'next-intl';

import { formatMomentDate } from '@/utils/format';

import { type BonusEntry, historySize } from '../bonus-repository';
import { entryLabelKey } from '../entry-label';
import { formatBonus } from '../format-bonus';

// The reason of an adjustment is written by an admin and shown as it is. The
// other reasons are codes of the database and have their own texts.
function EntryNote({ entry }: { entry: BonusEntry }) {
  const translate = useTranslations('bonus.history');
  if (!entry.reason) return null;

  const text =
    entry.reason === 'expired_part_not_taken'
      ? translate('expiredPartNotTaken')
      : entry.reason;

  return <p className="text-muted-foreground text-sm break-words">{text}</p>;
}

function HistoryItem({ entry }: { entry: BonusEntry }) {
  const locale = useLocale();
  const translate = useTranslations('bonus.history');

  return (
    <li className="flex flex-col gap-0.5 border-t py-3 first:border-t-0">
      <div className="flex items-start justify-between gap-3">
        <span>{translate(`types.${entryLabelKey(entry)}`)}</span>
        <span className="font-semibold whitespace-nowrap">
          {formatBonus(entry.amount, locale, true)}
        </span>
      </div>
      <p className="text-muted-foreground text-sm">
        {formatMomentDate(entry.createdAt, locale)}
      </p>
      <EntryNote entry={entry} />
    </li>
  );
}

export function HistoryList({ history }: { history: BonusEntry[] }) {
  const translate = useTranslations('bonus.history');

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xl">{translate('title')}</h2>
      {history.length === 0 ? (
        <p className="text-muted-foreground">{translate('empty')}</p>
      ) : (
        <ul>
          {history.map((entry) => (
            <HistoryItem key={entry.id} entry={entry} />
          ))}
        </ul>
      )}
      {history.length === historySize && (
        <p className="text-muted-foreground text-sm">
          {translate('last', { count: historySize })}
        </p>
      )}
    </section>
  );
}
