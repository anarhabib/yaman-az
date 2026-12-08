import { describe, expect, it } from 'vitest';

import az from '../messages/az.json';
import en from '../messages/en.json';
import ru from '../messages/ru.json';

function listKeys(node: object, prefix = ''): string[] {
  return Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'object'
      ? listKeys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

describe('message files', () => {
  it.each([
    ['ru', ru],
    ['en', en],
  ])('%s has the same texts as az', (_locale, messages) => {
    expect(listKeys(messages).sort()).toEqual(listKeys(az).sort());
  });
});
