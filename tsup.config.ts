import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/cli.ts', 'src/rbob/ledger.ts'], // Include ledger.ts for compilation
  format: ['cjs'],
  target: 'node22',
  outDir: 'dist',
  clean: true,
  banner: {
    js: '#!/usr/bin/env node',
  },
  noExternal: [/(.*)/],
  external: ['better-sqlite3'],
});
