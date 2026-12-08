// Hidden from people and screen readers: only automated fillers find it.
export function HoneypotField() {
  return (
    <input
      name="homepage"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="sr-only"
    />
  );
}
