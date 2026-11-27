// HearthLedger hand-in (Node 22, standard library only).
//
// The site lives in app/ next to this file: plain static files, no build step.
// This program copies app/ and screenshots/ into the output directory and writes
// dossier.json there, using the vendored make.fun library to build the dossier
// exactly as the scorer rebuilds it. Run it twice and the bytes must match.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Output-directory handling is deliberately defensive about the grader
// environment: the run may execute as an unprivileged user, so this program
// clears only the *contents* of the output directory and never removes the
// directory itself (deleting it would need write permission on its parent,
// which /output's parent / does not grant). A stale entry that resists
// removal (read-only, foreign-owned) is loosened and retried once, then
// warned about on stderr instead of killing the run outright; the copy and
// dossier steps that follow still fail loudly if they genuinely cannot
// proceed. Progress lines go to stderr so a future failure is diagnosable.

import { chmodSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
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

let step = 'start';
const log = (msg: string): void => {
  process.stderr.write(`hearthledger: ${msg}\n`);
};

// Best-effort recursive permission loosening for one stale entry: make every
// directory writable/traversable and every file writable so removal can
// proceed. Silently tolerates entries owned by someone else.
const loosenEntry = (path: string): void => {
  let st;
  try {
    st = lstatSync(path);
  } catch {
    return;
  }
  if (st.isSymbolicLink()) return;
  try {
    chmodSync(path, st.isDirectory() ? 0o700 : 0o600);
  } catch {
    return;
  }
  if (st.isDirectory()) {
    let children: string[] = [];
    try {
      children = readdirSync(path);
    } catch {
      return;
    }
    for (const child of children) loosenEntry(join(path, child));
  }
};

const removeEntry = (path: string): void => {
  try {
    rmSync(path, { recursive: true, force: true });
  } catch {
    loosenEntry(path);
    rmSync(path, { recursive: true, force: true });
  }
};

// Clear the output directory's contents, not the directory itself.
const clearDirContents = (dir: string): void => {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return;
    throw err;
  }
  const failures: string[] = [];
  for (const entry of entries) {
    try {
      removeEntry(join(dir, entry.name));
    } catch (err) {
      failures.push(`${entry.name}: ${(err as Error).message}`);
    }
  }
  if (failures.length > 0) {
    log(`warning: could not clear ${failures.length} stale ${failures.length === 1 ? 'entry' : 'entries'} in ${dir} (${failures.join('; ')}); continuing with what remains`);
  }
};

try {
  step = `preparing ${resolvedOut}`;
  log(step);
  try {
    mkdirSync(outDir, { recursive: true });
  } catch (err) {
    // The harness may have created the directory under ownership we cannot
    // change; if it exists, a failed mkdir is not fatal.
    if (!existsSync(outDir)) throw err;
    log(`warning: mkdir failed (${(err as Error).message}) but ${resolvedOut} exists; continuing`);
  }
  clearDirContents(outDir);

  step = 'copying app/';
  log(step);
  cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

  const shotsDir = join(outDir, 'screenshots');
  mkdirSync(shotsDir, { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    step = 'copying screenshots/';
    log(step);
    cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
  }

  step = 'writing dossier.json';
  log(step);
  writeFileSync(
    join(outDir, 'dossier.json'),
    buildDossier(outDir, {
      text_max_bytes: 163840,
      screenshots: { max: 4, max_bytes: 262144 },
      app_max_files: 993,
      app_max_bytes: 16777216,
    }),
  );

  log('done');
} catch (err) {
  process.stderr.write(`hearthledger: FAILED at ${step}: ${(err as Error).message}\n`);
  throw err;
}
