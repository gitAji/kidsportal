// Puts the in-browser Python (Pyodide) in public/, so it is served by this site
// and no child's browser has to fetch it from anyone else. Runs before `dev`
// and `build`.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';

const from = dirname(createRequire(import.meta.url).resolve('pyodide/package.json'));
const to = join(process.cwd(), 'public', 'pyodide');
mkdirSync(to, { recursive: true });
for (const file of ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']) {
    copyFileSync(join(from, file), join(to, file));
}
