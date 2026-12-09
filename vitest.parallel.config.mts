import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

// Needs the local database: see `npm run test:parallel`.
export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: { include: ['tests/parallel/**/*.test.ts'], testTimeout: 60_000 },
});
