'use client';

import { Camera, CameraOff } from 'lucide-react';
import type { RefObject } from 'react';

import { Button } from '@/components/ui/button';

import { usePartnerText } from '../partner-text';
import { useQrScanner } from './use-qr-scanner';

type CameraViewProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  onClose: () => void;
};

function CameraView({ videoRef, onClose }: CameraViewProps) {
  const text = usePartnerText().scan;

  return (
    <>
      <video
        ref={videoRef}
        aria-label={text.video}
        playsInline
        muted
        className="aspect-square w-full max-w-sm rounded-2xl bg-black object-cover"
      />
      <Button variant="outline" className="self-start" onClick={onClose}>
        <CameraOff />
        {text.close}
      </Button>
    </>
  );
}

// A button that opens the camera and reads the customer's QR code. The form
// below it takes the text when the camera is not allowed.
export function QrScanner({ onScan }: { onScan: (text: string) => void }) {
  const text = usePartnerText().scan;
  const { videoRef, state, open, close } = useQrScanner(onScan);

  return (
    <div className="flex flex-col gap-3">
      {state === 'open' ? (
        <CameraView videoRef={videoRef} onClose={close} />
      ) : (
        <Button className="self-start" onClick={open}>
          <Camera />
          {text.open}
        </Button>
      )}
      {state === 'denied' && (
        <p role="alert" className="text-destructive text-sm">
          {text.cameraDenied}
        </p>
      )}
    </div>
  );
}
