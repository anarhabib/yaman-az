import { FooterContacts } from './footer-contacts';
import { FooterNav } from './footer-nav';
import { PhotoCredits } from './photo-credits';

export function SiteFooter() {
  return (
    <footer className="mt-20 p-(--frame-inset)">
      <div className="bg-ink overflow-hidden rounded-3xl pt-12 text-white">
        <div className="wrap flex flex-col items-center gap-8 text-center">
          {/* Phones: all in the middle. Wider: name and links in a row, the
              icons under them in the middle. */}
          <div className="flex w-full flex-col items-center gap-6 md:flex-row md:justify-between">
            <p className="text-3xl font-medium">Yaman Shop &amp; Travel</p>
            <FooterNav />
          </div>
          <FooterContacts />
        </div>
        <PhotoCredits />
        <div
          aria-hidden
          className="mb-[-0.2em] bg-linear-to-b from-white/20 to-transparent bg-clip-text text-center text-[25vw] leading-none font-bold tracking-tighter text-transparent select-none"
        >
          YAMAN
        </div>
      </div>
    </footer>
  );
}
