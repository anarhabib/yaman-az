import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function Hero() {
  const translate = useTranslations('home');

  return (
    <section className="relative isolate flex min-h-104 items-end md:min-h-128">
      <Image
        src="/photos/baku.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 to-black/20" />
      <div className="wrap pb-24 text-white">
        <h1 className="text-4xl md:text-6xl">{translate('title')}</h1>
        <p className="mt-3 max-w-xl text-xl">{translate('lead')}</p>
      </div>
    </section>
  );
}
