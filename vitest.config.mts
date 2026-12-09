import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // tests/parallel needs the database, so it has its own command and config.
  test: {
    include: ['tests/**/*.test.ts'],
    exclude: ['tests/parallel/**', 'node_modules/**'],
  },
});
