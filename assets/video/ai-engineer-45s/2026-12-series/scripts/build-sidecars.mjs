// Writes zh / en SRT subtitles and a plain transcript per episode from episode.json.
// Timing matches the render: each scene's seconds split evenly across its cues.
import {mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const ts = (frames) => {
  const ms = Math.round((frames / FPS) * 1000);
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

for (const slug of readdirSync(join(root, 'episodes')).sort()) {
  const ep = JSON.parse(readFileSync(join(root, 'episodes', slug, 'episode.json'), 'utf8'));
  const out = join(root, 'renders', slug);
  mkdirSync(out, {recursive: true});
  for (const lang of ['zh', 'en']) {
    let from = 0;
    let n = 0;
    const srt = [];
    const text = [];
    for (const s of ep.scenes) {
      const d = Math.round(s.seconds * FPS);
      const per = d / Math.max(1, s.cues.length);
      s.cues.forEach((c, i) => {
        n += 1;
        srt.push(`${n}\n${ts(from + i * per)} --> ${ts(from + (i + 1) * per - 1)}\n${c[lang]}\n`);
        text.push(c[lang]);
      });
      from += d;
    }
    writeFileSync(join(out, `${slug}.${lang}.srt`), srt.join('\n'));
    writeFileSync(join(out, `${slug}.${lang}.transcript.txt`), text.join('\n') + '\n');
  }
  console.log('sidecars', slug);
}
