// Copies brand logos into public/ (PNG files under assets/video are git-ignored, so they are
// copied from the brand SoT at render time instead of being committed twice).
import {copyFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const logoDir = join(here, '../../../../logo');
const out = join(here, '../public/brand');
mkdirSync(out, {recursive: true});
for (const f of ['logo-zh-white.png', 'logo-en-white.svg', 'jr-box.svg']) copyFileSync(join(logoDir, f), join(out, f));
console.log('brand assets ready');
