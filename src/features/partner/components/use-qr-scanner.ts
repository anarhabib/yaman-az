'use client';

import {
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

// qr-scanner uses the browser's own reader where there is one (Chrome, Edge)
// and its own decoder elsewhere (iPhone Safari, Firefox), so every phone can
// scan. It is loaded only when the camera opens.
export type ScannerState = 'closed' | 'open' | 'denied';

type Camera = {
  videoRef: RefObject<HTMLVideoElement | null>;
  isOpen: boolean;
  onCode: (text: string) => void;
  onDenied: () => void;
};

async function startScanner(video: HTMLVideoElement, onCode: Camera['onCode']) {
  const { default: QrScanner } = await import('qr-scanner');
  const scanner = new QrScanner(video, (result) => onCode(result.data), {
    preferredCamera: 'environment',
    returnDetailedScanResult: true,
    highlightScanRegion: false,
    highlightCodeOutline: false,
  });
  await scanner.start();

  return scanner;
}

// Runs the camera while the scanner is open, and always lets it go again.
function useCamera({ videoRef, isOpen, onCode, onDenied }: Camera) {
  useEffect(() => {
    const video = videoRef.current;
    if (!isOpen || !video) return;

    let isStopped = false;
    let stop = () => {};

    startScanner(video, onCode).then((scanner) => {
      stop = () => {
        scanner.stop();
        scanner.destroy();
      };
      if (isStopped) stop();
    }, onDenied);

    return () => {
      isStopped = true;
      stop();
    };
  }, [videoRef, isOpen, onCode, onDenied]);
}

export function useQrScanner(onScan: (text: string) => void) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const latestOnScan = useRef(onScan);
  const [state, setState] = useState<ScannerState>('closed');
  const close = useCallback(() => setState('closed'), []);
  const onDenied = useCallback(() => setState('denied'), []);
  const onCode = useCallback(
    (text: string) => {
      latestOnScan.current(text);
      close();
    },
    [close],
  );

  useEffect(() => {
    latestOnScan.current = onScan;
  });
  useCamera({ videoRef, isOpen: state === 'open', onCode, onDenied });

  return { videoRef, state, open: () => setState('open'), close };
}
