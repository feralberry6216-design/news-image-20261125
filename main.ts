// news-image-20261125 entry (Node 22, standard library only).
// The image is entry.png beside this file: a front page drawn for
// Wednesday, 25 November 2026. The program copies it to /output/entry.png.
// Copying is byte-exact, so two runs write identical bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

copyFileSync(new URL('./entry.png', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));
