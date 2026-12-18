// Renders the silent picture of every episode in zh (zh + en subtitles burned in) and en (en subtitles),
// timed by episodes/<slug>/timing.json, then scripts/mix.mjs adds voice and music into the two masters.
// Usage: node scripts/render-all.mjs [P04 P06 ...]
import {execFileSync} from 'node:child_process';
import {readFileSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2);
execFileSync('node', [join(root, 'scripts/prepare-public.mjs')], {stdio: 'inherit'});
execFileSync('node', [join(root, 'scripts/timing.mjs')], {stdio: 'inherit'});
execFileSync('node', [join(root, 'scripts/build-sidecars.mjs')], {stdio: 'inherit'});
for (const slug of readdirSync(join(root, 'episodes')).sort()) {
  const {id} = JSON.parse(readFileSync(join(root, 'episodes', slug, 'episode.json'), 'utf8'));
  if (only.length && !only.includes(id)) continue;
  for (const lang of ['zh', 'en']) {
    const out = join(root, 'renders', slug, `${slug}.${lang}.picture.mp4`);
    execFileSync('npx', ['remotion', 'render', 'src/index.ts', `${id}-${lang}`, out, '--muted', '--crf=18', '--log=error'], {cwd: root, stdio: 'inherit'});
    console.log('rendered', out);
  }
}
execFileSync('node', [join(root, 'scripts/mix.mjs'), ...only], {stdio: 'inherit'});
