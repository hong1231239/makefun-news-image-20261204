// News-image entry for Friday 4 December 2026 (Node 22, standard library only).
// The image is the entry.png beside this file; this program copies it to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set, for local runs).
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The image is a whole 1024x1024 PNG, well under the 1 MiB cap, so the gate
// accepts it; copying the same file twice always writes the same bytes.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
