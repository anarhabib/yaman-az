import { encode } from 'uqr';

// Quiet zone around the code, in modules. Scanners need it.
const border = 2;

// One path with a square for each dark module, so no markup comes from the
// outside and the code needs no script.
function modulesPath(modules: boolean[][]) {
  return modules
    .flatMap((row, y) =>
      row.flatMap((isDark, x) =>
        isDark ? [`M${x + border} ${y + border}h1v1h-1z`] : [],
      ),
    )
    .join('');
}

export function QrImage({ text, label }: { text: string; label: string }) {
  const { data, size } = encode(text, { ecc: 'M' });
  const side = size + border * 2;

  return (
    <svg
      viewBox={`0 0 ${side} ${side}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className="size-56 max-w-full rounded-xl bg-white"
    >
      <path d={modulesPath(data)} className="fill-black" />
    </svg>
  );
}
