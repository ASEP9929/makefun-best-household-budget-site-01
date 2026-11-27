// HearthLedger hand-in (Node 22, standard library only).
//
// The site lives in app/ next to this file: plain static files, no build step.
// This program copies app/ and screenshots/ into the output directory and writes
// dossier.json there, using the vendored make.fun library to build the dossier
// exactly as the scorer rebuilds it. Run it twice and the bytes must match.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Never wipe the repository itself or the filesystem root if the variable is
// mis-set: only a dedicated output directory may be cleared and rebuilt.
const resolvedOut = join(outDir, '.');
if (resolvedOut === '/' || resolvedOut === join(repoRoot, '.')) {
  throw new Error('refusing to use ' + outDir + ' as the output directory');
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
