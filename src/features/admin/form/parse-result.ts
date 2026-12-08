export type ParseResult<Payload> =
  { ok: true; payload: Payload } | { ok: false; errors: string[] };

export function toResult<Payload>(
  payload: Payload,
  errors: string[],
): ParseResult<Payload> {
  return errors.length > 0 ? { ok: false, errors } : { ok: true, payload };
}
