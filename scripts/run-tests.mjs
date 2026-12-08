import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import path from 'node:path';

// Vitest loads itself twice, and finds no tests, when Windows reports the
// drive letter in lower case. Start it from the file system's own spelling.
const root = realpathSync.native(process.cwd());
const vitest = path.join(root, 'node_modules', 'vitest', 'vitest.mjs');
const { status } = spawnSync(
  process.execPath,
  [vitest, 'run', ...process.argv.slice(2)],
  { cwd: root, stdio: 'inherit' },
);

process.exit(status ?? 1);
