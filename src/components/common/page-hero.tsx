import type { ReactNode } from 'react';

import { HeroPhoto } from './hero-photo';

type PageHeroProps = {
  title: string;
  image?: string;
  transitionName?: string;
  lead?: ReactNode;
  children?: ReactNode;
};

export function PageHero(props: PageHeroProps) {
  return (
    <section className="p-(--frame-inset)">
      <div className="bg-ink relative isolate flex min-h-80 items-end overflow-hidden rounded-3xl md:min-h-112">
        {props.image && (
          <HeroPhoto src={props.image} transitionName={props.transitionName} />
        )}
        <div className="wrap flex flex-wrap items-end justify-between gap-6 pt-28 pb-8 text-white md:pb-10">
          <div className="motion-safe:animate-rise max-w-3xl">
            <h1 className="text-4xl md:text-6xl">{props.title}</h1>
            {props.lead && <div className="mt-3 text-lg">{props.lead}</div>}
          </div>
          {props.children}
        </div>
      </div>
    </section>
  );
}
