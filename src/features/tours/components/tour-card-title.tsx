import { CardPending } from '@/components/motion/card-pending';
import { IntentLink } from '@/components/motion/intent-link';

type TourCardTitleProps = { slug: string; title: string };

// The link covers the whole card, so the card itself is clickable.
export function TourCardTitle({ slug, title }: TourCardTitleProps) {
  return (
    <h3 className="text-xl">
      <IntentLink
        href={`/turlar/${slug}`}
        className="after:absolute after:inset-0"
      >
        {title}
        <CardPending />
      </IntentLink>
    </h3>
  );
}
