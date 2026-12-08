import { HeroPhoto } from '@/components/common/hero-photo';

export function HeroBackdrop() {
  return (
    <>
      <HeroPhoto src="/photos/balaken.jpg" />
      {/* Keeps the text readable where it falls on bright clouds. */}
      <div className="absolute inset-0 -z-10 bg-black/30 lg:bg-transparent lg:bg-linear-to-r lg:from-black/40 lg:to-transparent lg:to-45%" />
      {/* Decorative: the brand name fading into the sky. */}
      <div
        aria-hidden
        className="motion-safe:animate-rise pointer-events-none absolute inset-x-0 top-24 lg:top-20 -z-10 bg-linear-to-b from-white/55 to-white/5 bg-clip-text text-center text-[25vw] leading-none font-bold tracking-tighter text-transparent select-none"
      >
        YAMAN
      </div>
    </>
  );
}
